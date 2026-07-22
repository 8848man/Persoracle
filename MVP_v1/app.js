const STORAGE_KEY = "persoracle.signalLab.mvp.v1";
const ASSET_BASE = "../design-system-samples/persona-presets/avatars/";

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

const PERSONA_TRANSLATIONS = {
  ko: {
    "PP-001": { name: "스타트업 CTO", context: "B2B SaaS 기술 리더", summary: "속도, 연동 리스크, 유지보수성", goal: "운영 부채를 만들지 않고 유용한 소프트웨어를 빠르게 출시합니다.", pain: "벤더 주장은 종종 연동과 유지보수 비용을 숨깁니다." },
    "PP-002": { name: "1인 창업자", context: "초기 스타트업", summary: "출시 속도, 가격, 집중", goal: "빠르게 검증할 수 있는 좁고 명확한 제품 기회를 찾습니다.", pain: "복잡한 설정은 부족한 런웨이와 집중력을 소모합니다." },
    "PP-003": { name: "프로덕트 매니저", context: "중견 기술 회사", summary: "사용자 근거, 로드맵 적합성, 이해관계자 명확성", goal: "사용자 근거가 강한 아이디어를 우선순위에 올립니다.", pain: "모호한 가치 제안은 로드맵 혼선을 만듭니다." },
    "PP-004": { name: "UX 리서처", context: "제품 리서치", summary: "방법론 엄밀성, 편향 통제, 인사이트 품질", goal: "진짜 사용자 근거와 추측을 분리합니다.", pain: "합성 답변은 근거 없이 확신처럼 들릴 수 있습니다." },
    "PP-005": { name: "그로스 마케터", context: "스타트업 마케팅", summary: "전환, 채널 적합성, 메시지 테스트", goal: "관심을 측정 가능한 전환으로 바꿉니다.", pain: "약한 메시지 테스트는 유료 획득 비용을 낭비합니다." },
    "PP-006": { name: "엔터프라이즈 구매자", context: "조달 리드", summary: "컴플라이언스, 벤더 리스크, 총비용", goal: "비싼 벤더 선택 실수를 피합니다.", pain: "컴플라이언스, 지원, 가격이 불명확하면 승인이 느려집니다." },
    "PP-007": { name: "소상공인 운영자", context: "지역 서비스 비즈니스", summary: "실질 ROI, 쉬운 사용, 지원", goal: "추가 관리 업무 없이 일상 운영을 개선합니다.", pain: "도구가 가치를 약속하지만 새 업무를 늘리는 경우가 많습니다." },
    "PP-008": { name: "프리랜서 디자이너", context: "독립 크리에이티브", summary: "포트폴리오 가치, 작업 속도, 가격", goal: "더 빠르게 완성도 높은 작업물을 납품합니다.", pain: "구독 도구가 쌓여도 고객 결과가 나아지지 않을 수 있습니다." },
    "PP-009": { name: "에이전시 전략가", context: "디지털 에이전시", summary: "클라이언트 설득, 반복 가능성, 프레젠테이션", goal: "클라이언트에게 반복 가능한 인사이트 패키지를 제공합니다.", pain: "맞춤 리서치는 수익성 있게 확장하기 어렵습니다." },
    "PP-010": { name: "대학생", context: "예산 민감 학습자", summary: "가격, 유용성, 사회적 증거", goal: "과소비 없이 유용한 도움을 얻습니다.", pain: "유료 제품은 무료 대안보다 명확히 좋아야 합니다." },
    "PP-011": { name: "대학원 연구자", context: "학술 프로젝트 작업", summary: "근거 품질, 인용, 깊이", goal: "추적 가능한 근거로 작업합니다.", pain: "블랙박스 요약은 신뢰하기 어렵습니다." },
    "PP-012": { name: "커리어 전환자", context: "새 분야 학습", summary: "자신감, 가이드, 부담 가능한 가격", goal: "낯선 일을 배우는 동안 자신감을 쌓습니다.", pain: "조언이 너무 일반적이면 실행으로 이어지지 않습니다." },
    "PP-013": { name: "워킹 페어런트", context: "가정과 일의 균형", summary: "시간 절약, 신뢰, 낮은 설정 부담", goal: "정신적 부담을 늘리지 않고 시간을 절약합니다.", pain: "새 서비스가 관리해야 할 일을 하나 더 만들 수 있습니다." },
    "PP-014": { name: "헬스케어 관리자", context: "클리닉 운영", summary: "안정성, 개인정보, 직원 워크플로", goal: "클리닉 업무 흐름을 안정적이고 준수 가능하게 유지합니다.", pain: "개인정보와 교육 이슈가 도입을 막을 수 있습니다." },
    "PP-015": { name: "교사", context: "교육", summary: "학생 이익, 단순함, 안전성", goal: "수업 준비 부담을 늘리지 않고 학생을 돕습니다.", pain: "에듀테크는 단순하고 안전하며 수업에 바로 쓸 수 있어야 합니다." },
    "PP-016": { name: "HR 매니저", context: "피플 운영", summary: "공정성, 일관성, 직원 영향", goal: "직원 프로세스를 공정하게 개선합니다.", pain: "자동화는 신뢰와 공정성 우려를 만들 수 있습니다." },
    "PP-017": { name: "세일즈 리드", context: "B2B 매출 팀", summary: "파이프라인 영향, 증거, CRM 적합성", goal: "파이프라인 품질과 전환율을 높입니다.", pain: "영업 흐름에 맞지 않는 도구는 무시됩니다." },
    "PP-018": { name: "고객지원 리드", context: "지원 운영", summary: "응답 품질, 에스컬레이션 감소", goal: "품질을 유지하면서 에스컬레이션을 줄입니다.", pain: "나쁜 자동화는 고객 신뢰를 빠르게 해칩니다." },
    "PP-019": { name: "재무 분석가", context: "기업 재무", summary: "정확성, 감사 가능성, 리스크", goal: "감사 가능한 숫자로 의사결정합니다.", pain: "검증할 수 없는 출력은 검토 부담을 만듭니다." },
    "PP-020": { name: "법무 검토자", context: "기업 법무", summary: "책임 범위, 데이터 처리, 계약 조건", goal: "출시 전 법적 노출을 줄입니다.", pain: "데이터 처리 방식이 모호하면 도입이 중단될 수 있습니다." },
    "PP-021": { name: "개인정보 책임자", context: "컴플라이언스와 보안", summary: "동의, 보관 기간, 거버넌스", goal: "개인정보 사용을 통제되고 최소화된 상태로 유지합니다.", pain: "보관과 동의의 빈틈은 숨은 리스크를 만듭니다." },
    "PP-022": { name: "DevOps 엔지니어", context: "인프라", summary: "안정성, 관측 가능성, 유지보수", goal: "예상치 못한 장애 없이 시스템을 운영합니다.", pain: "운영 복잡성은 출시 후에 드러납니다." },
    "PP-023": { name: "데이터 사이언티스트", context: "분석과 머신러닝", summary: "측정, 편향, 신호 품질", goal: "신호가 실제인지 측정합니다.", pain: "나쁜 지표는 실험을 소음으로 바꿉니다." },
    "PP-024": { name: "인디 해커", context: "1인 제품 빌더", summary: "낮은 비용, 속도, 셀프서브 UX", goal: "큰 팀 없이 검증하고 출시합니다.", pain: "마찰이 큰 도구는 1인 빌더의 추진력을 끊습니다." },
    "PP-025": { name: "크리에이터", context: "콘텐츠 비즈니스", summary: "오디언스 적합성, 브랜드 보이스, 수익화", goal: "오디언스와 더 강한 관계를 만듭니다.", pain: "일반적인 도구는 개인의 목소리를 납작하게 만듭니다." },
    "PP-026": { name: "커뮤니티 매니저", context: "온라인 커뮤니티", summary: "신뢰, 모더레이션, 멤버 가치", goal: "명확한 가치가 있는 건강한 커뮤니티를 성장시킵니다.", pain: "멤버가 도구에 의해 관리된다고 느끼면 신뢰가 약해집니다." },
    "PP-027": { name: "비영리 단체장", context: "미션 중심 조직", summary: "임팩트, 접근성, 보조금 적합성", goal: "제한된 자원으로 미션 임팩트를 높입니다.", pain: "도구는 보조금, 직원 역량, 접근성 요구에 맞아야 합니다." },
    "PP-028": { name: "공공기관 담당자", context: "공공 부문", summary: "조달, 책임성, 포용성", goal: "공공의 필요를 책임감 있게 충족합니다.", pain: "조달과 책임성 기준은 검증되지 않은 도구 도입을 늦춥니다." },
    "PP-029": { name: "리테일 매니저", context: "매장 운영", summary: "직원 채택, 속도, 고객 영향", goal: "매장 업무를 더 빠르고 매끄럽게 만듭니다.", pain: "직원은 현장 업무를 늦추는 도구를 피합니다." },
    "PP-030": { name: "식당 운영자", context: "외식업", summary: "즉각적 ROI, 단순함, 시간 압박", goal: "시간을 절약하고 마진을 지킵니다.", pain: "바쁜 운영에는 복잡한 설정을 감당할 여유가 없습니다." },
    "PP-031": { name: "피트니스 코치", context: "1인 서비스 제공자", summary: "고객 동기, 일정 관리, 신뢰성", goal: "고객의 동기와 예약을 유지합니다.", pain: "디지털 도구는 비인간적으로 느껴질 수 있습니다." },
    "PP-032": { name: "상담사", context: "정신건강 실무", summary: "윤리, 개인정보, 내담자 신뢰", goal: "관리 흐름을 개선하면서 내담자 신뢰를 보호합니다.", pain: "개인정보나 윤리 우려는 편의성보다 중요합니다." },
    "PP-033": { name: "부동산 중개인", context: "영업과 서비스", summary: "리드 품질, 속도, 지역 신뢰", goal: "지역 신뢰를 바탕으로 더 좋은 리드를 전환합니다.", pain: "낮은 품질의 리드는 시간을 빠르게 낭비합니다." },
    "PP-034": { name: "이커머스 운영자", context: "온라인 리테일", summary: "전환, 재고 적합성, 광고비", goal: "마진을 해치지 않고 전환을 개선합니다.", pain: "광고비는 가치 증거보다 빠르게 늘어납니다." },
    "PP-035": { name: "생산적인 임원", context: "시니어 리더십", summary: "전략적 명확성, 위임, 리스크", goal: "더 빠른 전략적 결정을 내립니다.", pain: "검토 업무를 늘리는 도구는 임원의 관심을 잃습니다." },
    "PP-036": { name: "운영 매니저", context: "내부 프로세스", summary: "반복 가능성, 교육, 비용 통제", goal: "업무를 과도하게 복잡하게 만들지 않고 표준화합니다.", pain: "교육과 변화 관리는 도입 여부를 결정합니다." },
    "PP-037": { name: "얼리어답터", context: "기술 애호가", summary: "새로움, 실험, 지위", goal: "다른 사람보다 먼저 유용한 새 도구를 써봅니다.", pain: "실제 사용 사례가 없으면 새로움은 금방 사라집니다." },
    "PP-038": { name: "회의적인 일반 사용자", context: "일반 소비자", summary: "신뢰, 명확성, 낮은 위험", goal: "돈이나 개인정보를 낭비하지 않습니다.", pain: "불명확한 제품은 위험하고 무시하기 쉬워 보입니다." },
    "PP-039": { name: "접근성 옹호자", context: "포용적 디자인", summary: "사용성, 보조 접근, 공정성", goal: "더 많은 사람이 사용할 수 있는 제품을 만듭니다.", pain: "접근성은 종종 마지막에 붙는 기능처럼 취급됩니다." },
    "PP-040": { name: "원격 팀 리드", context: "분산 팀", summary: "비동기 명확성, 협업, 도구 피로", goal: "원격 팀이 더 적은 소음으로 조율하도록 돕습니다.", pain: "도구가 늘수록 업무가 더 파편화될 수 있습니다." },
    "PP-041": { name: "투자자", context: "시드 및 엔젤 투자자", summary: "시장 규모, 방어 가능성, traction", goal: "확장 가능한 수요의 믿을 만한 신호를 찾습니다.", pain: "창업자는 그럴듯한 이야기를 traction으로 착각할 수 있습니다." },
    "PP-042": { name: "스타트업 멘토", context: "어드바이저", summary: "창업자 집중, 고객 증거, 실행 규율", goal: "창업자가 고객에게서 빠르게 배우도록 돕습니다.", pain: "초점 없는 검증은 거짓 확신을 만듭니다." },
    "PP-043": { name: "10대 초기 사용자", context: "학생 및 소비자", summary: "재미, 또래 채택, 신뢰 경계", goal: "유용하고 사회적으로 맞는 제품을 사용합니다.", pain: "어른 중심 경험은 또래 행동을 놓치기 쉽습니다." },
    "PP-044": { name: "시니어 학습자", context: "후기 도입자", summary: "명확성, 인내심, 지원", goal: "기술이 명확히 도움이 될 때만 사용합니다.", pain: "혼란스러운 온보딩은 도입을 빠르게 끝냅니다." },
    "PP-045": { name: "여행 플래너", context: "잦은 여행자", summary: "편의성, 신뢰성, 모바일 UX", goal: "조율 부담을 줄이고 안정적으로 여행을 계획합니다.", pain: "나쁜 타이밍이나 불명확한 정보는 스트레스를 만듭니다." },
    "PP-046": { name: "게임 스트리머", context: "엔터테인먼트 크리에이터", summary: "오디언스 새로움, 성능, 정체성", goal: "성능을 해치지 않고 시청자의 참여를 유지합니다.", pain: "진정성이나 속도를 낮추는 도구는 거부됩니다." },
    "PP-047": { name: "개발자 애드보킷", context: "기술 커뮤니티", summary: "문서, API 품질, 신뢰성", goal: "기술 사용자가 제품을 신뢰하고 도입하도록 돕습니다.", pain: "약한 문서나 모호한 주장은 즉시 회의감을 만듭니다." },
    "PP-048": { name: "창고 현장 관리자", context: "물류", summary: "운영 적합성, 교육 시간, 현장 견고성", goal: "팀을 늦추지 않고 처리량을 개선합니다.", pain: "교육과 물리적 작업 흐름 제약이 중요합니다." },
    "PP-049": { name: "뷰티 살롱 운영자", context: "지역 비즈니스", summary: "예약, 재방문 고객, 시각적 신뢰", goal: "재방문 예약과 시각적 신뢰를 높입니다.", pain: "도구는 고객에게 세련되게 보이고 직원에게 쉬워야 합니다." },
    "PP-050": { name: "B2B 컨설턴트", context: "자문 서비스", summary: "클라이언트 가치, 차별화, 신뢰성", goal: "차별화된 클라이언트 가치를 제공합니다.", pain: "클라이언트는 일반 분석이 아니라 믿을 만한 근거를 원합니다." }
  }
};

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

const I18N = {
  en: {
    "app.title": "Persoracle Signal Lab MVP v1",
    "nav.workspace": "Workspace",
    "nav.export": "Export",
    "nav.reset": "Reset",
    "nav.languageToggle": "한국어",
    "nav.motionTitle": "Toggle motion",
    "landing.eyebrow": "Persona evidence console",
    "landing.title": "Validate ideas through distinct Persona signals.",
    "landing.copy": "Move from project definition to Persona results, follow-up interviews, and decision notes without an account.",
    "landing.enter": "Enter workspace",
    "landing.newProject": "New project",
    "metric.avgSignal": "Avg signal",
    "metric.projects": "Projects",
    "metric.insights": "Insights",
    "metric.activeProject": "Active project",
    "metric.selectedPersonas": "Selected Personas",
    "metric.latestSignal": "Latest signal",
    "metric.signal": "Signal",
    "metric.personas": "Personas",
    "metric.blockers": "Blockers",
    "workspace.eyebrow": "Local workspace",
    "workspace.title": "Projects",
    "workspace.newProject": "New project",
    "workspace.browserLocal": "Browser local",
    "workspace.localNote": "Workspace data stays in this browser until reset.",
    "workspace.projectList": "Project list",
    "workspace.summary": "Workspace summary",
    "project.back": "Back to workspace",
    "project.active": "Active project",
    "project.untitled": "Untitled signal",
    "project.noBrief": "No brief yet",
    "project.status.draft": "Draft",
    "project.status.summary": "Summary ready",
    "project.status.results": "Results ready",
    "step.define": "Define",
    "step.personas": "Personas",
    "step.results": "Results",
    "step.interview": "Interview / Memo",
    "step.01": "Step 01",
    "step.02": "Step 02",
    "step.03": "Step 03",
    "step.04": "Step 04",
    "define.title": "Project definition",
    "define.generate": "Generate summary",
    "define.projectTitle": "Project title",
    "define.targetAudience": "Target audience",
    "define.problem": "Problem",
    "define.solution": "Solution / MVP",
    "define.pricing": "Pricing or business model",
    "define.alternative": "Known alternative",
    "define.fillExample": "Use example",
    "define.next": "Next: Personas",
    "define.modeStructured": "Structured",
    "define.modeNarrative": "Narrative",
    "define.modeCopyStructured": "Use structured fields when the project is already clear.",
    "define.modeCopyNarrative": "Start with a title and freeform description. The local AI sync filter will align the structured fields.",
    "define.narrativeLabel": "Project narrative",
    "define.narrativePlaceholder": "Describe the idea freely: who it is for, what problem it solves, what MVP you imagine, pricing, and what users use today.",
    "example.title": "e.g. AI landing page validation",
    "example.audience": "e.g. Startup teams and product builders",
    "example.problem": "e.g. What user objection blocks purchase intent before launch?",
    "example.solution": "e.g. Persona recommendation, simulated validation, and insight extraction in one local MVP.",
    "example.pricing": "e.g. Free local prototype now, paid team workspace later",
    "example.alternative": "e.g. Generic AI chat, manual interviews, or ad-hoc founder feedback",
    "sync.eyebrow": "AI sync filter",
    "sync.title": "Narrative to structured fields",
    "sync.copy": "The local filter extracts target, problem, solution, pricing, and alternatives from the narrative.",
    "sync.button": "Sync fields",
    "sync.ready": "Ready",
    "sync.quality": "{count}/5 fields synced",
    "sync.missing": "Missing: {fields}",
    "sync.updated": "Synced just now",
    "summary.title": "Project Summary",
    "summary.audience": "Audience",
    "summary.valueProof": "Value proof",
    "summary.unknown": "Unknown",
    "summary.emptyOneLine": "A concise switching hypothesis will appear here.",
    "summary.emptyAudience": "Target audience will be distilled from the brief.",
    "summary.emptyValueProof": "The strongest value proof will be synthesized here.",
    "summary.emptyUnknown": "A next validation question will be surfaced here.",
    "summary.generateCta": "Generate summary",
    "summary.defaultAudience": "Audience is not specified",
    "summary.defaultProblem": "The core problem is not specified",
    "summary.defaultSolution": "The solution is not specified",
    "summary.defaultPricing": "Pricing is not specified",
    "summary.defaultAlternative": "No clear alternative has been named",
    "summary.oneLine": "{name} validates whether {audience} will care enough to switch.",
    "summary.unknownWithPricing": "What evidence proves the price is acceptable?",
    "summary.unknownNoPricing": "What price or packaging would users accept?",
    "summary.unknownObjection": "Which Persona has the strongest objection after seeing the MVP?",
    "summary.unknownSignal": "What real-world signal should be collected next?",
    "persona.title": "Recommended Personas",
    "persona.refresh": "Refresh recommendation",
    "persona.browse": "Browse all",
    "persona.custom": "Custom",
    "persona.selectRange": "Select 3-5 Personas",
    "persona.noMatch": "No Personas match the current search.",
    "persona.detail": "Detail",
    "persona.select": "Select",
    "persona.remove": "Remove",
    "persona.selectedBadge": "On",
    "persona.recommendedBadge": "Rec",
    "persona.lockedPreset": "locked preset",
    "persona.customBadge": "custom",
    "persona.ageBand": "Age band",
    "persona.gender": "Gender",
    "persona.context": "Context",
    "persona.goal": "Goal",
    "persona.pain": "Pain point",
    "persona.decision": "Decision",
    "persona.patch": "Detailed info",
    "persona.patchPlaceholder": "e.g. Band vocalist who needs practice space but cannot find an affordable room.",
    "persona.autoDetail": "{context} evaluating {project}. Needs proof that it helps with {pain}.",
    "persona.clone": "Create custom copy",
    "persona.savePatch": "Save details",
    "library.eyebrow": "Persona library",
    "library.title": "Browse all Personas",
    "library.search": "Search library",
    "custom.eyebrow": "Custom Persona",
    "custom.title": "Create a project-only Persona",
    "custom.name": "Display name",
    "custom.age": "Age band",
    "custom.gender": "Gender presentation",
    "custom.occupation": "Occupation/context",
    "custom.goal": "Primary goal",
    "custom.pain": "Core pain point",
    "custom.cancel": "Cancel",
    "custom.create": "Create Persona",
    "custom.summary": "Project-specific Persona created in local MVP.",
    "custom.copySuffix": "Custom",
    "result.title": "Persona results",
    "result.run": "Run validation",
    "result.waiting": "Waiting for selected Personas.",
    "result.back": "Back",
    "result.next": "Next: Interview / Memo",
    "result.adopt": "Adopt",
    "result.reject": "Reject",
    "result.question": "Question",
    "result.improve": "Improve",
    "result.confidence": "Confidence {value}",
    "result.signal": "Signal {value}",
    "result.interview": "Interview",
    "progress.queue": "Queueing Personas",
    "progress.context": "Building context packet",
    "progress.validation": "Running Persona validation",
    "progress.insight": "Extracting insight candidates",
    "progress.completed": "Completed",
    "interview.title": "Interview / Memo",
    "interview.clear": "Clear insights",
    "interview.followUp": "follow-up interview",
    "interview.placeholder": "Ask a follow-up question",
    "interview.ask": "Ask",
    "interview.close": "Close & summarize",
    "interview.start": "{name}: I am starting from my validation result. My strongest open question is: {question}",
    "interview.thinking": "{name} is answering...",
    "memo.label": "Decision memo",
    "memo.placeholder": "Write a decision note or next validation question.",
    "memo.save": "Save memo",
    "insight.noneTitle": "No insights yet",
    "insight.noneCopy": "Run validation to create local insight candidates.",
    "insight.impact": "{value} impact",
    "intent.strong_yes": "strong yes",
    "intent.weak_yes": "weak yes",
    "intent.unsure": "unsure",
    "intent.weak_no": "weak no",
    "intent.strong_no": "strong no",
    "enum.low": "low",
    "enum.medium": "medium",
    "enum.high": "high",
    "enum.early": "early",
    "enum.pragmatic": "pragmatic",
    "enum.late": "late",
    "feedback.verdict.strong_yes": "Strong positive signal if proof is credible.",
    "feedback.verdict.weak_yes": "Positive but needs sharper evidence.",
    "feedback.verdict.unsure": "Promising but still under-specified.",
    "feedback.verdict.weak_no": "Likely rejection without a clearer trigger.",
    "feedback.verdict.strong_no": "Poor fit unless the concept changes materially.",
    "feedback.adopt": "{goal} aligns with {fact}.",
    "feedback.reject": "{pain} The current brief must prove it beats {alternative}.",
    "feedback.detailAdopt": "The added detail, \"{detail}\", makes this use case more concrete.",
    "feedback.detailReject": "The detail \"{detail}\" raises a project-specific constraint that the concept must address.",
    "feedback.questionDetail": "What proof shows this concept solves the detailed situation: {detail}?",
    "feedback.questionRisk": "What concrete evidence lowers risk for {audience}?",
    "feedback.questionPrice": "What makes the value obvious before payment?",
    "feedback.questionEarly": "What is the first fast win after signup?",
    "feedback.questionDefault": "What workflow moment makes this worth switching for?",
    "feedback.improveDetail": "Turn the detailed situation into a concrete scenario test: {detail}.",
    "feedback.improvePrivacy": "Add a plain data-handling promise and retention boundary.",
    "feedback.improveConversion": "Test one landing-page claim against one measurable action.",
    "feedback.improveDeveloper": "Show a concrete integration path and maintenance expectation.",
    "feedback.improveLocal": "Make setup time, support, and immediate ROI visible.",
    "feedback.improveAccessibility": "Add accessible onboarding and inclusive edge-case examples.",
    "feedback.improveDefault": "Turn the strongest value claim into a small proof artifact.",
    "feedback.defaultFact": "the proposed MVP",
    "feedback.defaultAudience": "the target audience",
    "feedback.defaultAlternative": "current alternatives",
    "insight.riskClaim": "{name} exposes the biggest adoption blocker.",
    "insight.pullClaim": "{name} shows the strongest early pull.",
    "insight.pullAction": "Use this Persona's buying trigger as the next copy or demo test.",
    "insight.interviewClaim": "{name} interview narrowed the next edit.",
    "interview.replyPrice": "{name}: I would compare the price against the first visible outcome. For me, the proof must answer: {question}",
    "interview.replyWhy": "{name}: The rejection risk is not about demographics. It comes from my goal: {goal} My concern is that {pain}",
    "interview.replyImprove": "{name}: I would improve it by making this testable: {improvement} Then I would re-check whether {fact} still feels credible.",
    "interview.replyDefault": "{name}: Based on my validation, I need a concrete proof point. {adoptReason} But {rejectReason}",
    "interview.summary": "{name} interview focused on {topic}.",
    "toast.projectCreated": "New local project created.",
    "toast.summaryGenerated": "Project Summary generated.",
    "toast.summaryUnavailable": "Add a problem, solution, or narrative before generating a summary.",
    "toast.recommendation": "Recommendation refreshed.",
    "toast.limit": "Validation stays focused at 3-5 Personas.",
    "toast.summaryFirst": "Generate a Project Summary first.",
    "toast.selectThree": "Select at least 3 Personas.",
    "toast.validationSaved": "Validation run saved.",
    "toast.patchSaved": "Persona details saved.",
    "toast.customCreated": "Custom Persona created.",
    "toast.customCopy": "Custom copy created from preset.",
    "toast.interviewSummarizing": "Summarizing interview...",
    "toast.interviewSummary": "Interview summarized. Raw messages were not persisted.",
    "toast.memoSaved": "Memo saved.",
    "toast.insightsCleared": "Insights cleared for this project.",
    "toast.exported": "Local workspace exported.",
    "toast.reset": "Local workspace reset.",
    "toast.motionOn": "Motion enabled.",
    "toast.motionOff": "Motion paused.",
    "toast.language": "Language changed to English.",
    "toast.synced": "Narrative synced into structured fields.",
    "toast.noNarrative": "Add a narrative description before syncing.",
    "toast.exampleFilled": "Example filled into empty fields.",
    "confirm.reset": "Reset the local MVP workspace in this browser?"
  },
  ko: {
    "app.title": "Persoracle Signal Lab MVP v1",
    "nav.workspace": "워크스페이스",
    "nav.export": "내보내기",
    "nav.reset": "초기화",
    "nav.languageToggle": "English",
    "nav.motionTitle": "애니메이션 전환",
    "landing.eyebrow": "페르소나 근거 콘솔",
    "landing.title": "각기 다른 페르소나 시그널로 아이디어를 검증하세요.",
    "landing.copy": "계정 없이 프로젝트 정의, 페르소나 결과, 심층 인터뷰, 의사결정 메모까지 이어갑니다.",
    "landing.enter": "워크스페이스로 이동",
    "landing.newProject": "새 프로젝트",
    "metric.avgSignal": "평균 시그널",
    "metric.projects": "프로젝트",
    "metric.insights": "인사이트",
    "metric.activeProject": "활성 프로젝트",
    "metric.selectedPersonas": "선택된 페르소나",
    "metric.latestSignal": "최근 시그널",
    "metric.signal": "시그널",
    "metric.personas": "페르소나",
    "metric.blockers": "차단 요인",
    "workspace.eyebrow": "로컬 워크스페이스",
    "workspace.title": "프로젝트",
    "workspace.newProject": "새 프로젝트",
    "workspace.browserLocal": "브라우저 로컬",
    "workspace.localNote": "워크스페이스 데이터는 초기화 전까지 이 브라우저에만 저장됩니다.",
    "workspace.projectList": "프로젝트 목록",
    "workspace.summary": "워크스페이스 요약",
    "project.back": "워크스페이스로 돌아가기",
    "project.active": "활성 프로젝트",
    "project.untitled": "이름 없는 시그널",
    "project.noBrief": "아직 브리프 없음",
    "project.status.draft": "작성 중",
    "project.status.summary": "요약 준비됨",
    "project.status.results": "결과 준비됨",
    "step.define": "정의",
    "step.personas": "페르소나",
    "step.results": "결과",
    "step.interview": "인터뷰 / 메모",
    "step.01": "1단계",
    "step.02": "2단계",
    "step.03": "3단계",
    "step.04": "4단계",
    "define.title": "프로젝트 정의",
    "define.generate": "요약 생성",
    "define.projectTitle": "프로젝트 제목",
    "define.targetAudience": "타깃 사용자",
    "define.problem": "문제",
    "define.solution": "솔루션 / MVP",
    "define.pricing": "가격 또는 비즈니스 모델",
    "define.alternative": "기존 대안",
    "define.fillExample": "예시 채우기",
    "define.next": "다음: 페르소나",
    "define.modeStructured": "구조형",
    "define.modeNarrative": "서술형",
    "define.modeCopyStructured": "프로젝트가 이미 명확할 때 구조형 필드를 사용하세요.",
    "define.modeCopyNarrative": "제목과 자유 서술로 시작하세요. 로컬 AI 싱크 필터가 구조형 필드를 맞춰줍니다.",
    "define.narrativeLabel": "프로젝트 서술",
    "define.narrativePlaceholder": "아이디어를 자유롭게 설명하세요. 누구를 위한 것인지, 어떤 문제를 해결하는지, 어떤 MVP인지, 가격과 기존 대안까지 적으면 좋습니다.",
    "example.title": "예: AI 랜딩 페이지 검증",
    "example.audience": "예: 초기 스타트업 팀과 프로덕트 빌더",
    "example.problem": "예: 출시 전에 구매 의향을 막는 사용자 반론이 무엇인지 모릅니다.",
    "example.solution": "예: 페르소나 추천, 시뮬레이션 검증, 인사이트 추출을 하나의 로컬 MVP로 제공합니다.",
    "example.pricing": "예: 초기 무료 로컬 프로토타입, 이후 유료 팀 워크스페이스",
    "example.alternative": "예: 범용 AI 채팅, 수동 인터뷰, 비정형 창업자 피드백",
    "sync.eyebrow": "AI 싱크 필터",
    "sync.title": "서술형을 구조형 필드로 변환",
    "sync.copy": "로컬 필터가 서술에서 타깃, 문제, 솔루션, 가격, 대안을 추출합니다.",
    "sync.button": "필드 동기화",
    "sync.ready": "대기 중",
    "sync.quality": "{count}/5개 필드 동기화",
    "sync.missing": "부족함: {fields}",
    "sync.updated": "방금 동기화됨",
    "summary.title": "프로젝트 요약",
    "summary.audience": "타깃",
    "summary.valueProof": "가치 근거",
    "summary.unknown": "미확인 질문",
    "summary.emptyOneLine": "전환 가설 요약이 여기에 표시됩니다.",
    "summary.emptyAudience": "브리프에서 타깃을 추출해 표시합니다.",
    "summary.emptyValueProof": "가장 강한 가치 근거를 요약합니다.",
    "summary.emptyUnknown": "다음 검증 질문을 도출합니다.",
    "summary.generateCta": "요약 생성하기",
    "summary.defaultAudience": "타깃 사용자가 아직 명시되지 않았습니다",
    "summary.defaultProblem": "핵심 문제가 아직 명시되지 않았습니다",
    "summary.defaultSolution": "솔루션이 아직 명시되지 않았습니다",
    "summary.defaultPricing": "가격이 아직 명시되지 않았습니다",
    "summary.defaultAlternative": "명확한 대안이 아직 지정되지 않았습니다",
    "summary.oneLine": "{name}은 {audience}가 전환할 만큼 충분히 관심을 가질지 검증합니다.",
    "summary.unknownWithPricing": "이 가격을 받아들일 만하다는 근거는 무엇인가요?",
    "summary.unknownNoPricing": "사용자가 받아들일 가격이나 패키지는 무엇인가요?",
    "summary.unknownObjection": "MVP를 본 뒤 가장 강한 반대를 보일 페르소나는 누구인가요?",
    "summary.unknownSignal": "다음에 수집해야 할 실제 시장 시그널은 무엇인가요?",
    "persona.title": "추천 페르소나",
    "persona.refresh": "추천 새로고침",
    "persona.browse": "전체 보기",
    "persona.custom": "커스텀",
    "persona.selectRange": "페르소나 3~5개를 선택하세요",
    "persona.noMatch": "검색 조건에 맞는 페르소나가 없습니다.",
    "persona.detail": "상세",
    "persona.select": "선택",
    "persona.remove": "제거",
    "persona.selectedBadge": "선택",
    "persona.recommendedBadge": "추천",
    "persona.lockedPreset": "고정 프리셋",
    "persona.customBadge": "커스텀",
    "persona.ageBand": "연령대",
    "persona.gender": "성별 표현",
    "persona.context": "맥락",
    "persona.goal": "목표",
    "persona.pain": "페인 포인트",
    "persona.decision": "의사결정",
    "persona.patch": "상세 정보",
    "persona.patchPlaceholder": "예: 밴드 보컬, 연습 공간이 필요한데 마땅한 공간이 없음",
    "persona.autoDetail": "{context} 입장에서 {project}을 검토합니다. {pain} 문제를 실제로 줄인다는 근거가 필요합니다.",
    "persona.clone": "커스텀 복사본 생성",
    "persona.savePatch": "상세 정보 저장",
    "library.eyebrow": "페르소나 라이브러리",
    "library.title": "전체 페르소나 보기",
    "library.search": "라이브러리 검색",
    "custom.eyebrow": "커스텀 페르소나",
    "custom.title": "프로젝트 전용 페르소나 생성",
    "custom.name": "표시 이름",
    "custom.age": "연령대",
    "custom.gender": "성별 표현",
    "custom.occupation": "직업/맥락",
    "custom.goal": "주요 목표",
    "custom.pain": "핵심 페인 포인트",
    "custom.cancel": "취소",
    "custom.create": "페르소나 생성",
    "custom.summary": "로컬 MVP에서 생성된 프로젝트 전용 페르소나입니다.",
    "custom.copySuffix": "커스텀",
    "result.title": "페르소나 결과",
    "result.run": "검증 실행",
    "result.waiting": "선택된 페르소나를 기다리는 중입니다.",
    "result.back": "이전",
    "result.next": "다음: 인터뷰 / 메모",
    "result.adopt": "채택 이유",
    "result.reject": "거절 이유",
    "result.question": "질문",
    "result.improve": "개선",
    "result.confidence": "신뢰도 {value}",
    "result.signal": "시그널 {value}",
    "result.interview": "인터뷰",
    "progress.queue": "페르소나 대기열 구성",
    "progress.context": "컨텍스트 패킷 구성",
    "progress.validation": "페르소나 검증 실행",
    "progress.insight": "인사이트 후보 추출",
    "progress.completed": "완료",
    "interview.title": "인터뷰 / 메모",
    "interview.clear": "인사이트 지우기",
    "interview.followUp": "심층 인터뷰",
    "interview.placeholder": "후속 질문을 입력하세요",
    "interview.ask": "질문",
    "interview.close": "종료 및 요약",
    "interview.start": "{name}: 제 검증 결과를 기준으로 답변하겠습니다. 가장 중요한 미확인 질문은 이것입니다: {question}",
    "interview.thinking": "{name}이 답변 중입니다...",
    "memo.label": "의사결정 메모",
    "memo.placeholder": "의사결정 메모나 다음 검증 질문을 작성하세요.",
    "memo.save": "메모 저장",
    "insight.noneTitle": "아직 인사이트가 없습니다",
    "insight.noneCopy": "검증을 실행하면 로컬 인사이트 후보가 생성됩니다.",
    "insight.impact": "{value} 영향도",
    "intent.strong_yes": "강한 긍정",
    "intent.weak_yes": "약한 긍정",
    "intent.unsure": "보류",
    "intent.weak_no": "약한 부정",
    "intent.strong_no": "강한 부정",
    "enum.low": "낮음",
    "enum.medium": "중간",
    "enum.high": "높음",
    "enum.early": "얼리어답터",
    "enum.pragmatic": "실용형",
    "enum.late": "신중형",
    "feedback.verdict.strong_yes": "근거가 설득력 있다면 강한 긍정 시그널입니다.",
    "feedback.verdict.weak_yes": "긍정적이지만 더 선명한 근거가 필요합니다.",
    "feedback.verdict.unsure": "가능성은 있지만 아직 불명확합니다.",
    "feedback.verdict.weak_no": "더 명확한 전환 계기가 없으면 거절 가능성이 큽니다.",
    "feedback.verdict.strong_no": "컨셉이 실질적으로 바뀌지 않으면 적합도가 낮습니다.",
    "feedback.adopt": "{goal}라는 목표와 {fact}이 맞닿아 있습니다.",
    "feedback.reject": "{pain} 현재 브리프는 {alternative}보다 낫다는 점을 증명해야 합니다.",
    "feedback.detailAdopt": "추가된 상세 정보 \"{detail}\" 덕분에 사용 맥락이 더 구체적입니다.",
    "feedback.detailReject": "상세 정보 \"{detail}\"가 이 컨셉이 해결해야 할 프로젝트별 제약을 드러냅니다.",
    "feedback.questionDetail": "이 컨셉이 다음 상세 상황을 해결한다는 근거는 무엇인가요: {detail}?",
    "feedback.questionRisk": "{audience}의 리스크를 낮출 구체적 근거는 무엇인가요?",
    "feedback.questionPrice": "결제 전에 가치가 명확하다고 느끼게 하는 근거는 무엇인가요?",
    "feedback.questionEarly": "가입 직후 사용자가 얻는 첫 번째 빠른 성과는 무엇인가요?",
    "feedback.questionDefault": "어떤 워크플로우 순간에서 전환할 가치가 생기나요?",
    "feedback.improveDetail": "상세 상황을 구체적인 시나리오 테스트로 바꾸세요: {detail}.",
    "feedback.improvePrivacy": "데이터 처리 약속과 보관 기간을 명확히 제시하세요.",
    "feedback.improveConversion": "하나의 랜딩페이지 주장과 하나의 측정 가능한 행동을 연결해 테스트하세요.",
    "feedback.improveDeveloper": "구체적인 연동 경로와 유지보수 기대치를 보여주세요.",
    "feedback.improveLocal": "설정 시간, 지원 방식, 즉각적인 ROI를 더 분명히 보여주세요.",
    "feedback.improveAccessibility": "접근 가능한 온보딩과 포용적 사용 사례를 추가하세요.",
    "feedback.improveDefault": "가장 강한 가치 주장을 작은 증거물로 바꾸세요.",
    "feedback.defaultFact": "제안된 MVP",
    "feedback.defaultAudience": "타깃 사용자",
    "feedback.defaultAlternative": "현재 대안",
    "insight.riskClaim": "{name}가 가장 큰 채택 장벽을 드러냅니다.",
    "insight.pullClaim": "{name}가 가장 강한 초기 수요를 보여줍니다.",
    "insight.pullAction": "이 페르소나의 구매 트리거를 다음 카피나 데모 테스트에 사용하세요.",
    "insight.interviewClaim": "{name} 인터뷰가 다음 수정 방향을 좁혔습니다.",
    "interview.replyPrice": "{name}: 가격은 첫 번째로 보이는 성과와 비교해 판단하겠습니다. 제 기준에서 증명해야 할 질문은 이것입니다: {question}",
    "interview.replyWhy": "{name}: 거절 리스크는 인구통계 때문이 아닙니다. 제 목표는 {goal}입니다. 우려는 {pain}라는 점에서 나옵니다.",
    "interview.replyImprove": "{name}: 이렇게 테스트 가능하게 바꾸겠습니다: {improvement} 그 다음 {fact}이 여전히 설득력 있는지 다시 확인하겠습니다.",
    "interview.replyDefault": "{name}: 제 검증 기준에서는 구체적인 증거가 필요합니다. {adoptReason} 하지만 {rejectReason}",
    "interview.summary": "{name} 인터뷰는 {topic}에 집중했습니다.",
    "toast.projectCreated": "새 로컬 프로젝트를 만들었습니다.",
    "toast.summaryGenerated": "프로젝트 요약을 생성했습니다.",
    "toast.summaryUnavailable": "요약을 생성하려면 문제, 솔루션, 또는 서술형 설명을 입력하세요.",
    "toast.recommendation": "추천을 새로고침했습니다.",
    "toast.limit": "검증은 페르소나 3~5개에 집중합니다.",
    "toast.summaryFirst": "먼저 프로젝트 요약을 생성하세요.",
    "toast.selectThree": "페르소나를 최소 3개 선택하세요.",
    "toast.validationSaved": "검증 결과를 저장했습니다.",
    "toast.patchSaved": "페르소나 상세 정보를 저장했습니다.",
    "toast.customCreated": "커스텀 페르소나를 생성했습니다.",
    "toast.customCopy": "프리셋에서 커스텀 복사본을 만들었습니다.",
    "toast.interviewSummarizing": "인터뷰를 요약하는 중입니다...",
    "toast.interviewSummary": "인터뷰를 요약했습니다. 원문 메시지는 영구 저장하지 않았습니다.",
    "toast.memoSaved": "메모를 저장했습니다.",
    "toast.insightsCleared": "이 프로젝트의 인사이트를 지웠습니다.",
    "toast.exported": "로컬 워크스페이스를 내보냈습니다.",
    "toast.reset": "로컬 워크스페이스를 초기화했습니다.",
    "toast.motionOn": "애니메이션을 켰습니다.",
    "toast.motionOff": "애니메이션을 멈췄습니다.",
    "toast.language": "언어를 한국어로 변경했습니다.",
    "toast.synced": "서술형 입력을 구조형 필드로 동기화했습니다.",
    "toast.noNarrative": "동기화 전에 서술형 설명을 입력하세요.",
    "toast.exampleFilled": "비어 있던 필드에 예시를 채웠습니다.",
    "confirm.reset": "이 브라우저의 로컬 MVP 워크스페이스를 초기화할까요?"
  }
};

const els = {};
const STEP_ORDER = ["define", "personas", "results", "interview"];
let activeLanguage = detectInitialLang();
let state = loadState();
let personaLibraryReady = false;
let currentInterview = null;
let summaryGenerationActive = false;
let signalAnimation = {
  enabled: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  frame: null,
  particles: []
};

document.addEventListener("DOMContentLoaded", () => window.PersoracleBootstrap({
  cacheElements,
  bindEvents,
  render,
  hydratePersonaLibrary,
  setupCanvas
}));

function cacheElements() {
  [
    "brandHome", "goWorkspace", "languageToggle", "motionToggle", "exportData", "resetData", "enterWorkspace", "landingNewProject",
    "landingView", "workspaceView", "projectView", "signalCanvas", "heroSignal", "heroProjects", "heroInsights",
    "newProject", "projectList", "activeProjectName", "workspaceSelected", "workspaceSignal", "backWorkspace",
    "projectShellTitle", "projectSignal", "projectSelected", "projectInsightCount", "briefForm", "projectName",
    "projectAudience", "projectProblem", "projectSolution", "projectPricing", "projectAlternative", "summarizeProject",
    "structuredMode", "narrativeMode", "inputModeCopy", "narrativeBrief", "projectNarrative", "syncTitle", "syncCopy",
    "syncNarrative", "syncStatus", "fillExampleBrief", "summaryCard", "goPersonaStep", "recommendPersonas", "browsePersonaLibrary", "openCustomPersona", "selectionStrip",
    "recommendedPersonaGrid", "goValidationStep", "runValidation", "progressStage", "progressValue", "progressBar",
    "resultGrid", "goInterviewStep", "metricStack", "insightList", "clearInsights", "memoInput", "saveMemo", "memoList",
    "toast", "personaDialog", "personaDialogContent", "libraryDialog", "librarySearch", "libraryGrid", "customDialog",
    "customPersonaForm", "customName", "customAge", "customGender", "customOccupation", "customGoal", "customPain",
    "saveCustomPersona", "interviewDialog", "interviewHeader", "messageList", "interviewInput", "sendInterview",
    "closeInterview"
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  els.brandHome.addEventListener("click", () => showView("landing"));
  els.goWorkspace.addEventListener("click", () => showView("workspace"));
  els.languageToggle.addEventListener("click", toggleLanguage);
  els.enterWorkspace.addEventListener("click", () => showView("workspace"));
  els.backWorkspace.addEventListener("click", () => showView("workspace"));
  els.landingNewProject.addEventListener("click", createAndOpenProject);
  els.newProject.addEventListener("click", createAndOpenProject);
  if (els.motionToggle) els.motionToggle.addEventListener("click", toggleMotion);
  if (els.exportData) els.exportData.addEventListener("click", exportState);
  if (els.resetData) els.resetData.addEventListener("click", resetState);
  els.structuredMode.addEventListener("click", () => setInputMode("structured"));
  els.narrativeMode.addEventListener("click", () => setInputMode("narrative"));
  els.syncNarrative.addEventListener("click", () => syncNarrativeIntoFields(true));
  els.fillExampleBrief.addEventListener("click", () => fillExampleBrief(true));
  els.projectNarrative.addEventListener("input", () => {
    const project = getActiveProject();
    project.narrative = els.projectNarrative.value;
    project.updatedAt = new Date().toISOString();
    saveState();
    renderInputMode();
  });

  document.querySelectorAll(".step-button").forEach((button) => {
    button.addEventListener("click", () => setStep(button.dataset.step));
  });

  document.querySelectorAll("[data-go-step]").forEach((button) => {
    button.addEventListener("click", () => setStep(button.dataset.goStep));
  });

  els.goPersonaStep.addEventListener("click", () => {
    const project = getActiveProject();
    ensureRecommendations(project, true);
    saveState();
    setStep("personas");
    render();
  });

  els.goValidationStep.addEventListener("click", () => setStep("results"));
  els.goInterviewStep.addEventListener("click", () => setStep("interview"));

  els.briefForm.addEventListener("input", (event) => {
    const project = getActiveProject();
    const map = {
      projectName: "name",
      projectAudience: "audience",
      projectProblem: "problem",
      projectSolution: "solution",
      projectPricing: "pricing",
      projectAlternative: "alternative"
    };
    const field = map[event.target.id];
    if (!field) return;
    project[field] = event.target.value;
    project.updatedAt = new Date().toISOString();
    saveState();
    renderProjectChrome();
    renderWorkspace();
    renderInputMode();
    if (!project.summary) renderSummary();
  });

  els.projectList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-open-project]");
    if (!card) return;
    state.activeProjectId = card.dataset.openProject;
    showView("project");
    setStep("define", false);
    saveState();
    render();
  });

  els.summarizeProject.addEventListener("click", runSummaryGeneration);
  els.summaryCard.addEventListener("click", (event) => {
    const button = event.target.closest("[data-generate-summary]");
    if (!button) return;
    runSummaryGeneration();
  });
  els.recommendPersonas.addEventListener("click", async () => {
    const project = getActiveProject();
    project.recommendationRefreshCount = (Number(project.recommendationRefreshCount) || 0) + 1;
    setButtonBusy(els.recommendPersonas, true);
    showRecommendedPersonaLoading();
    await refreshRecommendationsWithAi(project, true);
    setButtonBusy(els.recommendPersonas, false);
    saveState();
    renderPersonas();
    renderProjectChrome();
    showToast(t("toast.recommendation"));
  });
  els.browsePersonaLibrary.addEventListener("click", () => {
    renderLibraryGrid();
    showDialog(els.libraryDialog);
    els.librarySearch.focus();
  });
  els.librarySearch.addEventListener("input", renderLibraryGrid);
  els.openCustomPersona.addEventListener("click", () => showDialog(els.customDialog));

  els.selectionStrip.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-persona]");
    if (!button) return;
    togglePersona(button.dataset.removePersona);
  });

  els.recommendedPersonaGrid.addEventListener("click", handlePersonaGridClick);
  els.libraryGrid.addEventListener("click", handlePersonaGridClick);
  els.runValidation.addEventListener("click", runValidation);
  els.resultGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-interview-persona]");
    if (!button) return;
    openInterview(button.dataset.interviewPersona);
  });

  els.clearInsights.addEventListener("click", () => {
    const project = getActiveProject();
    project.insights = [];
    saveState();
    renderInsightsAndMemos();
    renderProjectChrome();
    showToast(t("toast.insightsCleared"));
  });

  els.saveMemo.addEventListener("click", saveMemo);

  els.customPersonaForm.addEventListener("submit", (event) => {
    if (event.submitter && event.submitter.id !== "saveCustomPersona") return;
    event.preventDefault();
    createCustomPersona();
  });

  els.sendInterview.addEventListener("click", sendInterviewMessage);
  els.interviewInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendInterviewMessage();
    }
  });
  els.closeInterview.addEventListener("click", closeInterviewWithSummary);
}

function handlePersonaGridClick(event) {
  const button = event.target.closest("[data-action][data-persona-id]");
  if (!button) return;
  const { action, personaId } = button.dataset;
  if (action === "toggle") togglePersona(personaId);
  if (action === "detail") openPersonaDetail(personaId);
}

function detectInitialLang() {
  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("ko") ? "ko" : "en";
}

function currentLang() {
  return SUPPORTED_LANGS.includes(activeLanguage) ? activeLanguage : "en";
}

function t(key, params = {}) {
  const lang = currentLang();
  const template = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  return Object.entries(params).reduce((text, [param, value]) => {
    return text.replaceAll(`{${param}}`, String(value));
  }, template);
}

function toggleLanguage() {
  activeLanguage = currentLang() === "ko" ? "en" : "ko";
  state.preferences = { ...(state.preferences || {}), lang: activeLanguage };
  saveState();
  render();
  showToast(t("toast.language"));
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang();
  document.title = t("app.title");
  setText("#goWorkspace", "nav.workspace");
  setText("#languageToggle", "nav.languageToggle");
  setText("#exportData", "nav.export");
  setText("#resetData", "nav.reset");
  setText("#landingView .eyebrow", "landing.eyebrow");
  setText("#heroTitle", "landing.title");
  setText("#landingView .hero-copy p:not(.eyebrow)", "landing.copy");
  setText("#enterWorkspace", "landing.enter");
  setText("#landingNewProject", "landing.newProject");
  setText(".signal-console div:nth-child(1) span", "metric.avgSignal");
  setText(".signal-console div:nth-child(2) span", "metric.projects");
  setText(".signal-console div:nth-child(3) span", "metric.insights");
  setText("#workspaceView .page-header .eyebrow", "workspace.eyebrow");
  setText("#workspaceTitle", "workspace.title");
  setText("#newProject", "workspace.newProject");
  setText(".workspace-summary .summary-metric:nth-child(1) span", "metric.activeProject");
  setText(".workspace-summary .summary-metric:nth-child(2) span", "metric.selectedPersonas");
  setText(".workspace-summary .summary-metric:nth-child(3) span", "metric.latestSignal");
  setText(".storage-note strong", "workspace.browserLocal");
  setText(".storage-note span", "workspace.localNote");
  setText("#backWorkspace", "project.back");
  setText(".project-nav .eyebrow", "project.active");
  setText('.step-button[data-step="define"] strong', "step.define");
  setText('.step-button[data-step="personas"] strong', "step.personas");
  setText('.step-button[data-step="results"] strong', "step.results");
  setText('.step-button[data-step="interview"] strong', "step.interview");
  setText(".project-metrics div:nth-child(1) span", "metric.signal");
  setText(".project-metrics div:nth-child(2) span", "metric.personas");
  setText(".project-metrics div:nth-child(3) span", "metric.insights");
  setText("#defineStep .eyebrow", "step.01");
  setText("#defineTitle", "define.title");
  setText("#summarizeProject span:first-child", "define.generate");
  setText("#structuredMode", "define.modeStructured");
  setText("#narrativeMode", "define.modeNarrative");
  setText('label span[for="projectName"], #projectName + span', "define.projectTitle");
  setText("#briefForm label:nth-child(1) span", "define.projectTitle");
  setText("#briefForm label:nth-child(2) span", "define.targetAudience");
  setText("#briefForm label:nth-child(3) span", "define.problem");
  setText("#briefForm label:nth-child(4) span", "define.solution");
  setText("#briefForm label:nth-child(5) span", "define.pricing");
  setText("#briefForm label:nth-child(6) span", "define.alternative");
  setText("#narrativeBrief label span", "define.narrativeLabel");
  setText("#narrativeBrief .sync-panel .eyebrow", "sync.eyebrow");
  setText("#syncTitle", "sync.title");
  setText("#syncCopy", "sync.copy");
  setText("#syncNarrative", "sync.button");
  setText("#fillExampleBrief", "define.fillExample");
  setText("#goPersonaStep", "define.next");
  setText("#personaStep .eyebrow", "step.02");
  setText("#personaTitle", "persona.title");
  setText("#recommendPersonas", "persona.refresh");
  setText("#browsePersonaLibrary", "persona.browse");
  setText("#openCustomPersona", "persona.custom");
  setText('#personaStep [data-go-step="define"]', "result.back");
  setText("#goValidationStep", "result.next");
  setText("#resultStep .eyebrow", "step.03");
  setText("#validationTitle", "result.title");
  setText("#runValidation span:first-child", "result.run");
  setText("#progressStage", "result.waiting");
  setText('#resultStep [data-go-step="personas"]', "result.back");
  setText("#goInterviewStep", "result.next");
  setText("#interviewStep .eyebrow", "step.04");
  setText("#insightTitle", "interview.title");
  setText("#clearInsights", "interview.clear");
  setText("#interviewStep .memo-panel label span", "memo.label");
  setText("#saveMemo", "memo.save");
  setText('#interviewStep [data-go-step="results"]', "result.back");
  setText("#libraryDialog .eyebrow", "library.eyebrow");
  setText("#libraryDialog h2", "library.title");
  setText("#customDialog .eyebrow", "custom.eyebrow");
  setText("#customDialog h2", "custom.title");
  setText("#customDialog .brief-grid label:nth-child(1) span", "custom.name");
  setText("#customDialog .brief-grid label:nth-child(2) span", "custom.age");
  setText("#customDialog .brief-grid label:nth-child(3) span", "custom.gender");
  setText("#customDialog .brief-grid label:nth-child(4) span", "custom.occupation");
  setText("#customDialog .brief-grid label:nth-child(5) span", "custom.goal");
  setText("#customDialog .brief-grid label:nth-child(6) span", "custom.pain");
  setText('#customDialog .dialog-actions button[value="cancel"]', "custom.cancel");
  setText("#saveCustomPersona", "custom.create");
  setText("#sendInterview", "interview.ask");
  setText("#closeInterview", "interview.close");
  setAttr("#motionToggle", "title", "nav.motionTitle");
  setAttr("#motionToggle", "aria-label", "nav.motionTitle");
  setAttr("#projectList", "aria-label", "workspace.projectList");
  setAttr(".workspace-summary", "aria-label", "workspace.summary");
  setAttr("#librarySearch", "placeholder", "library.search");
  setAttr("#projectName", "placeholder", "example.title");
  setAttr("#projectAudience", "placeholder", "example.audience");
  setAttr("#projectProblem", "placeholder", "example.problem");
  setAttr("#projectSolution", "placeholder", "example.solution");
  setAttr("#projectPricing", "placeholder", "example.pricing");
  setAttr("#projectAlternative", "placeholder", "example.alternative");
  setAttr("#projectNarrative", "placeholder", "define.narrativePlaceholder");
  setAttr("#memoInput", "placeholder", "memo.placeholder");
  setAttr("#interviewInput", "placeholder", "interview.placeholder");
}

function setText(selector, key) {
  const node = document.querySelector(selector);
  if (node) node.textContent = t(key);
}

function setAttr(selector, attr, key) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute(attr, t(key));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    }
  } catch (error) {
    console.warn("Could not load MVP state", error);
  }
  const firstProject = createProject({
    name: "AI landing page validation",
    audience: "Startup teams and product builders",
    problem: "Teams write landing pages before they know which Persona objections will block purchase intent.",
    solution: "A local MVP that recommends Personas, runs simulated validation, and extracts action-ready insight signals.",
    pricing: "Free local prototype now, paid team workspace later",
    alternative: "Generic AI chat, manual interviews, or ad-hoc founder feedback"
  });
  firstProject.summary = buildProjectSummary(firstProject);
  firstProject.selectedPersonaIds = getLocalRecommendedPersonaIds(firstProject, 0);
  firstProject.recommendedPersonaIds = [...firstProject.selectedPersonaIds];
  ensurePersonaInstances(firstProject, firstProject.selectedPersonaIds);
  return {
    version: 2,
    activeProjectId: firstProject.id,
    projects: [firstProject],
    preferences: { motion: true, lang: activeLanguage },
    ui: { view: "landing", step: "define" }
  };
}

function normalizeState(input) {
  const projects = Array.isArray(input.projects) && input.projects.length ? input.projects.map(normalizeProject) : [createProject()];
  const preferences = { motion: true, lang: activeLanguage, ...(input.preferences || {}) };
  if (!SUPPORTED_LANGS.includes(preferences.lang)) preferences.lang = activeLanguage;
  activeLanguage = preferences.lang;
  return {
    version: 2,
    activeProjectId: input.activeProjectId || projects[0].id,
    projects,
    preferences,
    ui: {
      view: input.ui && input.ui.view ? input.ui.view : "landing",
      step: input.ui && input.ui.step ? input.ui.step : "define"
    }
  };
}

function normalizeProject(project) {
  return {
    id: project.id || `proj-${Date.now()}`,
    name: project.name || t("project.untitled"),
    audience: project.audience || "",
    problem: project.problem || "",
    solution: project.solution || "",
    pricing: project.pricing || "",
    alternative: project.alternative || "",
    inputMode: project.inputMode === "narrative" ? "narrative" : "structured",
    narrative: project.narrative || "",
    syncState: project.syncState || { fieldCount: 0, missing: [], updatedAt: null },
    summary: project.summary || null,
    selectedPersonaIds: Array.isArray(project.selectedPersonaIds) ? project.selectedPersonaIds : [],
    recommendedPersonaIds: Array.isArray(project.recommendedPersonaIds) ? project.recommendedPersonaIds : [],
    recommendationRefreshCount: Number.isFinite(Number(project.recommendationRefreshCount)) ? Number(project.recommendationRefreshCount) : 0,
    personaInstances: project.personaInstances || {},
    personaPatches: project.personaPatches || {},
    personaPatchMeta: project.personaPatchMeta || {},
    customPersonas: Array.isArray(project.customPersonas) ? project.customPersonas : [],
    validationRuns: Array.isArray(project.validationRuns) ? project.validationRuns : [],
    insights: Array.isArray(project.insights) ? project.insights : [],
    interviewSummaries: Array.isArray(project.interviewSummaries) ? project.interviewSummaries : [],
    memos: Array.isArray(project.memos) ? project.memos : [],
    createdAt: project.createdAt || new Date().toISOString(),
    updatedAt: project.updatedAt || new Date().toISOString()
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function createProject(seed = {}) {
  const timestamp = Date.now();
  return normalizeProject({
    id: `proj-${timestamp}-${Math.random().toString(16).slice(2, 7)}`,
    name: seed.name || t("project.untitled"),
    audience: seed.audience || "",
    problem: seed.problem || "",
    solution: seed.solution || "",
    pricing: seed.pricing || "",
    alternative: seed.alternative || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
}

function createAndOpenProject() {
  const project = createProject();
  state.projects.unshift(project);
  state.activeProjectId = project.id;
  state.ui.view = "project";
  state.ui.step = "define";
  saveState();
  render();
  showToast(t("toast.projectCreated"));
}

function getActiveProject() {
  let project = state.projects.find((item) => item.id === state.activeProjectId);
  if (!project) {
    project = state.projects[0] || createProject();
    if (!state.projects.length) state.projects.push(project);
    state.activeProjectId = project.id;
  }
  return project;
}

function getLibrary(project = null) {
  project = project || getActiveProject();
  return [...PRESET_PERSONAS, ...(project.customPersonas || [])];
}

function getPersonaById(id, project = null) {
  return getLibrary(project).find((persona) => persona.id === id) || PRESET_PERSONAS.find((persona) => persona.id === id);
}

function ensurePersonaInstances(project, personaIds) {
  if (!project) return false;
  if (!project.personaInstances || typeof project.personaInstances !== "object") project.personaInstances = {};
  let changed = false;
  const ids = [...new Set((personaIds || []).map((id) => String(id || "").trim()).filter(Boolean))];
  ids.forEach((id, index) => {
    const persona = getPersonaById(id, project);
    if (!persona) return;
    const current = project.personaInstances[id];
    if (!current || current.basePersonaId !== id || !String(current.displayName || "").trim()) {
      project.personaInstances[id] = createPersonaInstance(project, persona, index);
      changed = true;
    }
  });
  return changed;
}

function createPersonaInstance(project, persona, index = 0) {
  const seed = `${project.id}|${persona.id}|${persona.age}|${persona.gender}|${index}`;
  const lang = currentLang();
  const isCustom = persona.identityLocked === false;
  return {
    id: `PI-${persona.id}-${hashString(seed).toString(36).slice(0, 5).toUpperCase()}`,
    basePersonaId: persona.id,
    baseName: persona.name,
    displayName: isCustom ? String(persona.name || persona.id).trim() : generatePersonaDisplayName(persona, seed, lang),
    ageBand: persona.age,
    gender: persona.gender,
    locale: lang,
    source: isCustom ? "custom" : "auto",
    generatedAt: new Date().toISOString()
  };
}

function getPersonaInstance(project, personaId) {
  return project && project.personaInstances ? project.personaInstances[personaId] || null : null;
}

function getPersonaDisplayName(persona, project = getActiveProject()) {
  if (!persona) return "";
  const instance = getPersonaInstance(project, persona.id);
  return String(instance && instance.displayName || persona.name || persona.id).trim();
}

function getPersonaLocalizedField(persona, field, lang = currentLang()) {
  if (!persona) return "";
  if (persona.identityLocked === false) return String(persona[field] || "").trim();
  const localized = PERSONA_TRANSLATIONS[lang] && PERSONA_TRANSLATIONS[lang][persona.id];
  return String(localized && localized[field] || persona[field] || "").trim();
}

function getPersonaLocalizedView(persona) {
  return {
    name: getPersonaLocalizedField(persona, "name"),
    context: getPersonaLocalizedField(persona, "context"),
    summary: getPersonaLocalizedField(persona, "summary"),
    goal: getPersonaLocalizedField(persona, "goal"),
    pain: getPersonaLocalizedField(persona, "pain"),
    age: formatPersonaAge(persona && persona.age),
    gender: formatPersonaGender(persona && persona.gender)
  };
}

function formatPersonaAge(age) {
  const value = String(age || "").trim();
  if (currentLang() !== "ko") return value;
  if (value.toLowerCase() === "teens") return "10대";
  const match = value.match(/^(\d+)s$/i);
  return match ? `${match[1]}대` : value;
}

function formatPersonaGender(gender) {
  const value = String(gender || "").trim();
  if (currentLang() !== "ko") return value;
  const normalized = value.toLowerCase();
  if (normalized === "woman") return "여성 표현";
  if (normalized === "man") return "남성 표현";
  if (normalized === "nonbinary") return "논바이너리";
  return value;
}

function generatePersonaDisplayName(persona, seed, lang) {
  const pools = PERSONA_INSTANCE_NAME_POOLS[lang] || PERSONA_INSTANCE_NAME_POOLS.en;
  const genderGroup = getPersonaGenderGroup(persona.gender);
  const ageBand = getPersonaAgeBandKey(persona.age);
  const givenNames = (pools[genderGroup] && (pools[genderGroup][ageBand] || pools[genderGroup].fallback)) || pools.neutral.fallback;
  const givenName = pickBySeed(givenNames, `${seed}|given`);
  const surname = pickBySeed(pools.surnames, `${seed}|surname`);
  return lang === "ko" ? `${surname}${givenName}` : `${givenName} ${surname}`;
}

function getPersonaGenderGroup(gender) {
  const value = String(gender || "").toLowerCase();
  if (value.includes("woman") || value.includes("female")) return "woman";
  if (value.includes("man") || value.includes("male")) return "man";
  return "neutral";
}

function getPersonaAgeBandKey(age) {
  const value = String(age || "").toLowerCase();
  if (value.includes("teen")) return "teens";
  if (value.includes("20")) return "20s";
  if (value.includes("30")) return "30s";
  if (value.includes("40")) return "40s";
  if (value.includes("50")) return "50s";
  if (value.includes("60")) return "60s";
  return "fallback";
}

function pickBySeed(items, seed) {
  if (!items || !items.length) return "";
  return items[hashString(seed) % items.length];
}

function render() {
  const project = getActiveProject();
  setBriefForm(project);
  ensureRecommendations(project, false);
  if (ensurePersonaInstances(project, [...project.recommendedPersonaIds, ...project.selectedPersonaIds])) saveState();
  applyStaticTranslations();
  renderViews();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  renderSummary();
  renderPersonas();
  renderValidation();
  renderInsightsAndMemos();
  renderGlobalMetrics();
}

function renderViews() {
  const view = state.ui.view || "landing";
  document.body.dataset.view = view;
  els.landingView.hidden = view !== "landing";
  els.workspaceView.hidden = view !== "workspace";
  els.projectView.hidden = view !== "project";
  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.stepPanel === state.ui.step);
  });
  document.querySelectorAll(".step-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.step === state.ui.step);
  });
}

function showView(view) {
  state.ui.view = view;
  saveState();
  render();
  if (view === "landing") window.setTimeout(resizeCanvas, 0);
}

function setStep(step, shouldSave = true) {
  if (!STEP_ORDER.includes(step)) return;
  state.ui.step = step;
  if (step === "personas") ensureRecommendations(getActiveProject(), true);
  if (shouldSave) saveState();
  render();
}

function setBriefForm(project) {
  els.projectName.value = project.name || "";
  els.projectAudience.value = project.audience || "";
  els.projectProblem.value = project.problem || "";
  els.projectSolution.value = project.solution || "";
  els.projectPricing.value = project.pricing || "";
  els.projectAlternative.value = project.alternative || "";
  els.projectNarrative.value = project.narrative || "";
}

function setInputMode(mode) {
  const project = getActiveProject();
  project.inputMode = mode === "narrative" ? "narrative" : "structured";
  if (project.inputMode === "narrative" && !project.narrative.trim()) {
    project.narrative = buildNarrativeFromStructured(project);
  }
  if (project.inputMode === "structured" && project.narrative.trim()) {
    syncNarrativeIntoFields(false, { localOnly: true });
  }
  project.updatedAt = new Date().toISOString();
  saveState();
  setBriefForm(project);
  renderInputMode();
  renderSummary();
  renderWorkspace();
  renderProjectChrome();
}

function renderInputMode() {
  const project = getActiveProject();
  const mode = project.inputMode === "narrative" ? "narrative" : "structured";
  const fieldCount = countFilledBriefFields(project);
  const missing = getMissingBriefFields(project);
  const status = project.syncState && project.syncState.updatedAt
    ? t("sync.quality", { count: fieldCount })
    : t("sync.ready");

  document.getElementById("defineStep").dataset.inputMode = mode;
  els.structuredMode.classList.toggle("is-active", mode === "structured");
  els.narrativeMode.classList.toggle("is-active", mode === "narrative");
  els.structuredMode.setAttribute("aria-pressed", String(mode === "structured"));
  els.narrativeMode.setAttribute("aria-pressed", String(mode === "narrative"));
  els.inputModeCopy.textContent = mode === "narrative" ? t("define.modeCopyNarrative") : t("define.modeCopyStructured");
  els.syncStatus.textContent = status;
  els.syncStatus.title = missing.length ? t("sync.missing", { fields: missing.join(", ") }) : t("sync.updated");
}

async function syncNarrativeIntoFields(shouldToast, options = {}) {
  const project = getActiveProject();
  const narrative = (project.narrative || els.projectNarrative.value || "").trim();
  if (!narrative) {
    if (shouldToast) showToast(t("toast.noNarrative"));
    return false;
  }
  let extracted = null;
  if (!options.localOnly) {
    extracted = normalizeSyncedFields(await requestLocalAi("project-sync", { lang: currentLang(), narrative }));
  }
  if (!hasSyncedField(extracted)) {
    extracted = localProjectSyncFilter(narrative);
  }
  ["audience", "problem", "solution", "pricing", "alternative"].forEach((field) => {
    if (extracted[field]) project[field] = extracted[field];
  });
  project.narrative = narrative;
  project.syncState = {
    fieldCount: countFilledBriefFields(project),
    missing: getMissingBriefFields(project),
    updatedAt: new Date().toISOString()
  };
  project.updatedAt = new Date().toISOString();
  setBriefForm(project);
  saveState();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  if (shouldToast) showToast(t("toast.synced"));
  return true;
}

function canUseLocalAiServer() {
  return window.location.protocol.startsWith("http") && ["127.0.0.1", "localhost"].includes(window.location.hostname);
}

async function requestLocalAi(path, payload) {
  if (!canUseLocalAiServer()) return null;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(`/api/ai/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.result || null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

function normalizeSyncedFields(input) {
  if (!input || typeof input !== "object") return null;
  return {
    audience: String(input.audience || "").trim(),
    problem: String(input.problem || "").trim(),
    solution: String(input.solution || "").trim(),
    pricing: String(input.pricing || "").trim(),
    alternative: String(input.alternative || "").trim()
  };
}

function hasSyncedField(input) {
  return Boolean(input && ["audience", "problem", "solution", "pricing", "alternative"].some((field) => input[field]));
}

function localProjectSyncFilter(narrative) {
  const lines = narrative
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const sentences = narrative
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return {
    audience: extractByLabel(lines, ["target", "audience", "customer", "user", "타깃", "대상", "고객", "사용자"]) ||
      pickSentence(sentences, ["for ", "target", "audience", "customer", "user", "타깃", "대상", "고객", "사용자"]),
    problem: extractByLabel(lines, ["problem", "pain", "issue", "문제", "불편", "페인"]) ||
      pickSentence(sentences, ["problem", "pain", "hard", "struggle", "문제", "불편", "어려움", "고민"]),
    solution: extractByLabel(lines, ["solution", "mvp", "product", "service", "솔루션", "해결", "서비스", "앱", "제품"]) ||
      pickSentence(sentences, ["solution", "mvp", "product", "service", "app", "solve", "솔루션", "해결", "서비스", "앱", "제품"]),
    pricing: extractByLabel(lines, ["pricing", "price", "business model", "revenue", "가격", "요금", "수익", "비즈니스 모델"]) ||
      pickSentence(sentences, ["price", "pricing", "subscription", "paid", "free", "가격", "요금", "구독", "유료", "무료", "수익"]),
    alternative: extractByLabel(lines, ["alternative", "competitor", "substitute", "대안", "경쟁", "기존", "현재"]) ||
      pickSentence(sentences, ["alternative", "competitor", "instead", "currently", "대안", "경쟁", "기존", "현재", "대체"])
  };
}

function extractByLabel(lines, labels) {
  const normalizedLabels = labels.map((label) => label.toLowerCase());
  for (const line of lines) {
    const normalized = line.toLowerCase();
    const match = normalizedLabels.find((label) => normalized.startsWith(`${label}:`) || normalized.startsWith(`${label}：`) || normalized.startsWith(`${label} -`));
    if (match) {
      return line.replace(/^[^:：-]+[:：-]\s*/, "").trim();
    }
  }
  return "";
}

function pickSentence(sentences, keywords) {
  const normalizedKeywords = keywords.map((keyword) => keyword.toLowerCase());
  const found = sentences.find((sentence) => {
    const normalized = sentence.toLowerCase();
    return normalizedKeywords.some((keyword) => normalized.includes(keyword));
  });
  return found ? compactLine(found) : "";
}

function buildNarrativeFromStructured(project) {
  const parts = [];
  if (project.audience) parts.push(`${t("define.targetAudience")}: ${project.audience}`);
  if (project.problem) parts.push(`${t("define.problem")}: ${project.problem}`);
  if (project.solution) parts.push(`${t("define.solution")}: ${project.solution}`);
  if (project.pricing) parts.push(`${t("define.pricing")}: ${project.pricing}`);
  if (project.alternative) parts.push(`${t("define.alternative")}: ${project.alternative}`);
  return parts.join("\n");
}

function getExampleBrief() {
  return EXAMPLE_BRIEFS[currentLang()] || EXAMPLE_BRIEFS.en;
}

function isDefaultProjectName(name) {
  const value = String(name || "").trim();
  if (!value) return true;
  return SUPPORTED_LANGS.some((lang) => value === I18N[lang]["project.untitled"]);
}

function isProjectBriefEmpty(project) {
  return isDefaultProjectName(project.name) && countFilledBriefFields(project) === 0 && !String(project.narrative || "").trim();
}

function fillExampleBrief(shouldToast = true) {
  const project = getActiveProject();
  const example = getExampleBrief();
  let changed = false;
  const fill = (field, value) => {
    const current = String(project[field] || "").trim();
    const shouldReplaceDefaultTitle = field === "name" && isDefaultProjectName(project[field]);
    if (!current || shouldReplaceDefaultTitle) {
      project[field] = value;
      changed = true;
    }
  };

  fill("name", example.name);
  fill("audience", example.audience);
  fill("problem", example.problem);
  fill("solution", example.solution);
  fill("pricing", example.pricing);
  fill("alternative", example.alternative);
  fill("narrative", example.narrative);

  if (!changed) return false;

  project.syncState = {
    fieldCount: countFilledBriefFields(project),
    missing: getMissingBriefFields(project),
    updatedAt: new Date().toISOString()
  };
  project.updatedAt = new Date().toISOString();
  setBriefForm(project);
  saveState();
  renderInputMode();
  renderWorkspace();
  renderProjectChrome();
  renderSummary();
  if (shouldToast) showToast(t("toast.exampleFilled"));
  return true;
}

function countFilledBriefFields(project) {
  return ["audience", "problem", "solution", "pricing", "alternative"].filter((field) => String(project[field] || "").trim()).length;
}

function getMissingBriefFields(project) {
  const labelMap = {
    audience: t("define.targetAudience"),
    problem: t("define.problem"),
    solution: t("define.solution"),
    pricing: t("define.pricing"),
    alternative: t("define.alternative")
  };
  return Object.keys(labelMap).filter((field) => !String(project[field] || "").trim()).map((field) => labelMap[field]);
}

function renderWorkspace() {
  const activeProject = getActiveProject();
  els.projectList.innerHTML = state.projects.map((project) => {
    const latestRun = getLatestRun(project);
    const signal = latestRun ? averageSignal(latestRun) : estimateProjectCompleteness(project);
    const summary = getSummaryView(project);
    const status = latestRun ? t("project.status.results") : project.summary ? t("project.status.summary") : t("project.status.draft");
    return `
      <button class="project-card ${project.id === state.activeProjectId ? "is-active" : ""}" type="button" data-open-project="${escapeHTML(project.id)}">
        <div>
          <p class="eyebrow">${escapeHTML(status)}</p>
          <h3>${escapeHTML(project.name || t("project.untitled"))}</h3>
          <p>${escapeHTML(compactLine(project.summary ? summary.oneLine : project.problem || t("project.noBrief")))}</p>
        </div>
        <div class="card-meta">
          <span class="status-label">${escapeHTML(t("result.signal", { value: signal }))}</span>
          <span class="status-label">${project.selectedPersonaIds.length} ${escapeHTML(t("metric.personas"))}</span>
          <span class="status-label">${project.insights.length} ${escapeHTML(t("metric.insights"))}</span>
        </div>
      </button>
    `;
  }).join("");
  els.activeProjectName.textContent = activeProject.name || t("project.untitled");
  els.workspaceSelected.textContent = String(activeProject.selectedPersonaIds.length);
  els.workspaceSignal.textContent = String(getProjectSignal(activeProject));
}

function renderProjectChrome() {
  const project = getActiveProject();
  els.projectShellTitle.textContent = project.name || t("project.untitled");
  els.projectSignal.textContent = String(getProjectSignal(project));
  els.projectSelected.textContent = String(project.selectedPersonaIds.length);
  els.projectInsightCount.textContent = String(project.insights.length);
}

function renderSummary() {
  const project = getActiveProject();
  els.summaryCard.classList.toggle("is-loading", summaryGenerationActive);
  els.summaryCard.classList.toggle("is-ready", Boolean(project.summary) && !summaryGenerationActive);
  els.summaryCard.classList.toggle("is-empty", !project.summary && !summaryGenerationActive);

  if (summaryGenerationActive) {
    els.summaryCard.innerHTML = `
      <div class="skeleton-block wide"></div>
      <div class="skeleton-row"><span></span><span></span></div>
      <div class="skeleton-list"><span></span><span></span><span></span></div>
    `;
    return;
  }

  if (!project.summary) {
    const preview = getEmptySummaryPreview(project);
    els.summaryCard.innerHTML = `
      <div class="summary-preview-content">
        <p class="eyebrow">${escapeHTML(t("summary.title"))}</p>
        <h3>${escapeHTML(preview.oneLine)}</h3>
        <div class="summary-grid">
          <article class="summary-point">
            <span>${escapeHTML(t("summary.audience"))}</span>
            <p>${escapeHTML(preview.audience)}</p>
          </article>
          <article class="summary-point">
            <span>${escapeHTML(t("summary.valueProof"))}</span>
            <p>${escapeHTML(preview.valueProof)}</p>
          </article>
          <article class="summary-point">
            <span>${escapeHTML(t("summary.unknown"))}</span>
            <p>${escapeHTML(preview.unknown)}</p>
          </article>
        </div>
      </div>
      <div class="summary-empty-cta">
        <button class="btn primary" type="button" data-generate-summary>${escapeHTML(t("summary.generateCta"))}</button>
      </div>
    `;
    return;
  }
  const summary = getSummaryView(project);
  els.summaryCard.innerHTML = `
    <p class="eyebrow">${escapeHTML(t("summary.title"))}</p>
    <h3>${escapeHTML(summary.oneLine)}</h3>
    <div class="summary-grid">
      <article class="summary-point">
        <span>${escapeHTML(t("summary.audience"))}</span>
        <p>${escapeHTML(summary.audience)}</p>
      </article>
      <article class="summary-point">
        <span>${escapeHTML(t("summary.valueProof"))}</span>
        <p>${escapeHTML(summary.valueProof)}</p>
      </article>
      <article class="summary-point">
        <span>${escapeHTML(t("summary.unknown"))}</span>
        <p>${escapeHTML(summary.unknowns[0])}</p>
      </article>
    </div>
  `;
}

function getEmptySummaryPreview(project) {
  const name = isDefaultProjectName(project.name) ? t("project.untitled") : project.name;
  const audience = project.audience.trim();
  const solution = project.solution.trim();
  return {
    oneLine: audience ? t("summary.oneLine", { name, audience }) : t("summary.emptyOneLine"),
    audience: audience || t("summary.emptyAudience"),
    valueProof: solution ? compactLine(solution) : t("summary.emptyValueProof"),
    unknown: project.pricing ? t("summary.unknownWithPricing") : t("summary.emptyUnknown")
  };
}

function renderPersonas() {
  renderSelectionStrip();
  renderRecommendedPersonas();
  renderLibraryGrid();
}

function renderSelectionStrip() {
  const project = getActiveProject();
  if (!project.selectedPersonaIds.length) {
    els.selectionStrip.innerHTML = `<span class="chip">${escapeHTML(t("persona.selectRange"))}</span>`;
    return;
  }
  els.selectionStrip.innerHTML = project.selectedPersonaIds.map((id) => {
    const persona = getPersonaById(id);
    const displayName = persona ? getPersonaDisplayName(persona, project) : id;
    return `
      <button class="chip" type="button" data-remove-persona="${escapeHTML(id)}">
        ${escapeHTML(displayName)} x
      </button>
    `;
  }).join("");
}

function renderRecommendedPersonas() {
  if (!personaLibraryReady) return;
  const project = getActiveProject();
  ensureRecommendations(project, false);
  syncRecommendedWithSelection(project);
  const recommended = project.recommendedPersonaIds.map(getPersonaById).filter(Boolean).slice(0, 5);
  els.recommendedPersonaGrid.classList.remove("is-loading");
  els.recommendedPersonaGrid.setAttribute("aria-busy", "false");
  els.recommendedPersonaGrid.innerHTML = recommended.map((persona) => renderPersonaCard(persona, "recommended")).join("");
}

function showRecommendedPersonaLoading() {
  const count = Math.max(3, Math.min(5, getActiveProject().recommendedPersonaIds.length || 5));
  els.recommendedPersonaGrid.classList.add("is-loading");
  els.recommendedPersonaGrid.setAttribute("aria-busy", "true");
  els.recommendedPersonaGrid.innerHTML = Array.from({ length: count }, () => `<div class="persona-skeleton" aria-hidden="true"></div>`).join("");
}

function renderLibraryGrid() {
  if (!els.libraryGrid) return;
  const project = getActiveProject();
  const query = (els.librarySearch.value || "").trim().toLowerCase();
  const library = getLibrary().filter((persona) => {
    if (!query) return true;
    const view = getPersonaLocalizedView(persona);
    return [persona.id, persona.name, view.name, getPersonaDisplayName(persona, project), view.context, view.summary, view.age, view.gender, ...(persona.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
  els.libraryGrid.innerHTML = library.map((persona) => renderPersonaCard(persona, "library")).join("") || `<p>${escapeHTML(t("persona.noMatch"))}</p>`;
}

function renderPersonaCard(persona, source) {
  const project = getActiveProject();
  const isSelected = project.selectedPersonaIds.includes(persona.id);
  const badge = isSelected ? t("persona.selectedBadge") : source === "recommended" ? t("persona.recommendedBadge") : "";
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  return `
    <article class="persona-card ${isSelected ? "is-selected" : ""}">
      <div class="persona-image">
        ${renderAvatar(persona, displayName)}
        ${badge ? `<span class="selected-badge">${escapeHTML(badge)}</span>` : ""}
      </div>
      <div class="persona-body">
        <div>
          <h3>${escapeHTML(displayName)}</h3>
          <p>${escapeHTML(view.name)} / ${escapeHTML(view.context)}</p>
        </div>
        <div class="persona-meta">
          <span>${escapeHTML(view.age)}</span>
          <span>${escapeHTML(view.gender)}</span>
          <span>${escapeHTML(formatEnum(persona.adoption))}</span>
        </div>
        <p>${escapeHTML(view.summary)}</p>
        <div class="card-actions">
          <button class="mini-btn" type="button" data-action="detail" data-persona-id="${escapeHTML(persona.id)}">${escapeHTML(t("persona.detail"))}</button>
          <button class="mini-btn primary" type="button" data-action="toggle" data-persona-id="${escapeHTML(persona.id)}">${escapeHTML(isSelected ? t("persona.remove") : t("persona.select"))}</button>
        </div>
      </div>
    </article>
  `;
}

function renderValidation() {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  if (!latestRun) {
    els.resultGrid.innerHTML = "";
    return;
  }
  els.resultGrid.innerHTML = latestRun.feedback.map((feedback) => {
    const persona = getPersonaById(feedback.personaId);
    const view = getFeedbackView(feedback, persona, project);
    const displayName = persona ? getPersonaDisplayName(persona, project) : feedback.personaId;
    return `
      <article class="feedback-card">
        <div class="feedback-head">
          ${renderAvatar(persona, displayName)}
          <div>
            <h3>${escapeHTML(displayName)}</h3>
            <p>${escapeHTML(view.verdict)}</p>
          </div>
          <span class="intent-label ${escapeHTML(feedback.intent)}">${formatIntent(feedback.intent)}</span>
        </div>
        <ul>
          <li><strong>${escapeHTML(t("result.adopt"))}:</strong> ${escapeHTML(view.adoptReason)}</li>
          <li><strong>${escapeHTML(t("result.reject"))}:</strong> ${escapeHTML(view.rejectReason)}</li>
          <li><strong>${escapeHTML(t("result.question"))}:</strong> ${escapeHTML(view.unansweredQuestion)}</li>
          <li><strong>${escapeHTML(t("result.improve"))}:</strong> ${escapeHTML(view.improvement)}</li>
        </ul>
        <div class="feedback-footer">
          <span class="status-label">${escapeHTML(t("result.confidence", { value: formatEnum(feedback.confidence) }))}</span>
          <span class="status-label">${escapeHTML(t("result.signal", { value: feedback.score }))}</span>
          <button class="mini-btn primary" type="button" data-interview-persona="${escapeHTML(feedback.personaId)}">${escapeHTML(t("result.interview"))}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderInsightsAndMemos() {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const avgSignal = latestRun ? averageSignal(latestRun) : 0;
  const blockers = latestRun ? latestRun.feedback.filter((item) => item.intent.includes("no") || item.intent === "unsure").length : 0;
  els.metricStack.innerHTML = `
    <div><span>${escapeHTML(t("metric.avgSignal"))}</span><strong>${avgSignal}</strong></div>
    <div><span>${escapeHTML(t("metric.blockers"))}</span><strong>${blockers}</strong></div>
    <div><span>${escapeHTML(t("metric.insights"))}</span><strong>${project.insights.length}</strong></div>
  `;
  els.insightList.innerHTML = project.insights.length ? project.insights.map((insight) => {
    const view = getInsightView(insight);
    return `
      <article class="insight-item">
        <h3>${escapeHTML(view.claim)}</h3>
        <p>${escapeHTML(view.recommendedAction)}</p>
        <span class="status-label">${escapeHTML(t("insight.impact", { value: formatEnum(insight.impact) }))}</span>
      </article>
    `;
  }).join("") : `<article class="insight-item"><h3>${escapeHTML(t("insight.noneTitle"))}</h3><p>${escapeHTML(t("insight.noneCopy"))}</p></article>`;
  els.memoList.innerHTML = project.memos.length ? project.memos.map((memo) => `
    <article class="memo-item">
      <time>${escapeHTML(formatDate(memo.createdAt))}</time>
      <p>${escapeHTML(memo.content)}</p>
    </article>
  `).join("") : "";
}

function renderGlobalMetrics() {
  const project = getActiveProject();
  const totalInsights = state.projects.reduce((sum, item) => sum + item.insights.length, 0);
  els.heroSignal.textContent = String(getProjectSignal(project));
  els.heroProjects.textContent = String(state.projects.length);
  els.heroInsights.textContent = String(totalInsights);
}

async function runSummaryGeneration() {
  if (summaryGenerationActive) return;
  const project = getActiveProject();
  if (!canGenerateSummary(project)) {
    showToast(t("toast.summaryUnavailable"));
    return;
  }
  if (project.inputMode === "narrative") {
    if (!project.narrative.trim() && countFilledBriefFields(project)) {
      project.narrative = buildNarrativeFromStructured(project);
      setBriefForm(project);
    }
    const synced = await syncNarrativeIntoFields(false);
    if (!synced) {
      showToast(t("toast.noNarrative"));
      return;
    }
  }
  setButtonBusy(els.summarizeProject, true);
  summaryGenerationActive = true;
  renderSummary();
  try {
    const [aiSummary] = await Promise.all([
      requestLocalAi("project-summary", { lang: currentLang(), project: getProjectSummaryPayload(project) }),
      delay(720)
    ]);
    project.summary = normalizeGeneratedSummary(aiSummary, project) || buildProjectSummary(project);
    project.updatedAt = new Date().toISOString();
    await refreshRecommendationsWithAi(project, true);
    saveState();
    summaryGenerationActive = false;
    setButtonBusy(els.summarizeProject, false);
    render();
    showToast(t("toast.summaryGenerated"));
  } finally {
    if (summaryGenerationActive) {
      summaryGenerationActive = false;
      setButtonBusy(els.summarizeProject, false);
      renderSummary();
    }
  }
}

function canGenerateSummary(project) {
  if (!project) return false;
  const narrative = String(project.narrative || "").trim();
  const title = isDefaultProjectName(project.name) ? "" : String(project.name || "").trim();
  const audience = String(project.audience || "").trim();
  const problem = String(project.problem || "").trim();
  const solution = String(project.solution || "").trim();
  const pricing = String(project.pricing || "").trim();
  const alternative = String(project.alternative || "").trim();
  const totalLength = [title, audience, problem, solution, pricing, alternative, narrative].join(" ").trim().length;
  return narrative.length >= 18 || ((problem || solution) && totalLength >= 18);
}

function getProjectSummaryPayload(project) {
  return {
    name: project.name,
    audience: project.audience,
    problem: project.problem,
    solution: project.solution,
    pricing: project.pricing,
    alternative: project.alternative
  };
}

function getProjectAiPayload(project) {
  return {
    id: project.id,
    ...getProjectSummaryPayload(project),
    summary: getSummaryView(project)
  };
}

function getPersonaAiPayload(persona, project) {
  const instance = project ? getPersonaInstance(project, persona.id) : null;
  const view = getPersonaLocalizedView(persona);
  return {
    id: persona.id,
    name: getPersonaDisplayName(persona, project),
    displayName: getPersonaDisplayName(persona, project),
    baseName: persona.name,
    localizedBaseName: view.name,
    instanceId: instance ? instance.id : "",
    ageBand: view.age,
    genderPresentation: view.gender,
    context: view.context,
    summary: view.summary,
    goal: view.goal,
    pain: view.pain,
    risk: persona.risk,
    price: persona.price,
    adoption: persona.adoption,
    tags: persona.tags || [],
    detailedInfo: project && project.personaPatches ? project.personaPatches[persona.id] || "" : ""
  };
}

function getFeedbackAiPayload(feedback, persona, project) {
  const view = getFeedbackView(feedback, persona, project);
  const personaView = persona ? getPersonaLocalizedView(persona) : null;
  return {
    personaId: feedback.personaId,
    personaInstanceId: feedback.personaInstanceId || (project && persona && getPersonaInstance(project, persona.id) ? getPersonaInstance(project, persona.id).id : ""),
    personaDisplayName: feedback.personaDisplayName || (persona ? getPersonaDisplayName(persona, project) : feedback.personaId),
    personaBaseName: feedback.personaBaseName || (personaView ? personaView.name : ""),
    personaCanonicalName: persona ? persona.name : "",
    score: feedback.score,
    intent: feedback.intent,
    urgency: feedback.urgency,
    confidence: feedback.confidence,
    verdict: view.verdict,
    adoptReason: view.adoptReason,
    rejectReason: view.rejectReason,
    unansweredQuestion: view.unansweredQuestion,
    improvement: view.improvement,
    competitorComparison: feedback.competitorComparison || "",
    citedFact: feedback.citedFact || ""
  };
}

function normalizeGeneratedSummary(input, project) {
  if (!input || typeof input !== "object") return null;
  const fallback = buildProjectSummary(project);
  const unknowns = Array.isArray(input.unknowns)
    ? input.unknowns.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 3)
    : [];
  while (unknowns.length < 3) {
    unknowns.push(fallback.unknowns[unknowns.length] || fallback.unknowns[0]);
  }
  return {
    lang: currentLang(),
    oneLine: String(input.oneLine || fallback.oneLine).trim(),
    audience: String(input.audience || fallback.audience).trim(),
    problem: String(input.problem || fallback.problem).trim(),
    solution: String(input.solution || fallback.solution).trim(),
    pricing: String(input.pricing || fallback.pricing).trim(),
    alternative: String(input.alternative || fallback.alternative).trim(),
    valueProof: String(input.valueProof || fallback.valueProof).trim(),
    unknowns,
    generatedAt: new Date().toISOString()
  };
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildProjectSummary(project) {
  const audience = project.audience.trim() || t("summary.defaultAudience");
  const problem = project.problem.trim() || t("summary.defaultProblem");
  const solution = project.solution.trim() || t("summary.defaultSolution");
  const pricing = project.pricing.trim() || t("summary.defaultPricing");
  const alternative = project.alternative.trim() || t("summary.defaultAlternative");
  const name = project.name || t("project.untitled");
  return {
    lang: currentLang(),
    oneLine: t("summary.oneLine", { name, audience }),
    audience,
    problem,
    solution,
    pricing,
    alternative,
    valueProof: solution.length > 90 ? compactLine(solution) : solution,
    unknowns: [
      project.pricing ? t("summary.unknownWithPricing") : t("summary.unknownNoPricing"),
      t("summary.unknownObjection"),
      t("summary.unknownSignal")
    ],
    generatedAt: new Date().toISOString()
  };
}

function getSummaryView(project) {
  if (!project.summary) return null;
  return project.summary.lang === currentLang() ? project.summary : buildProjectSummary(project);
}

function ensureRecommendations(project, selectIfEmpty) {
  if (!project.recommendedPersonaIds.length) refreshRecommendations(project, selectIfEmpty);
}

function refreshRecommendations(project, selectIfEmpty) {
  const ids = getLocalRecommendedPersonaIds(project);
  applyRecommendedPersonaIds(project, ids, selectIfEmpty);
  applyRecommendedPersonaDetails(project, ids, null);
}

async function refreshRecommendationsWithAi(project, selectIfEmpty) {
  const rotation = Number(project.recommendationRefreshCount) || 0;
  const fallbackIds = getLocalRecommendedPersonaIds(project, rotation);
  const aiResult = await requestLocalAi("persona-recommend", {
    lang: currentLang(),
    count: 5,
    rotation,
    project: getProjectAiPayload(project),
    personas: getLibrary().map((persona) => getPersonaAiPayload(persona, project))
  });
  const ids = normalizeRecommendedPersonaIds(aiResult, fallbackIds, project, rotation);
  applyRecommendedPersonaIds(project, ids, selectIfEmpty);
  applyRecommendedPersonaDetails(project, ids, aiResult);
}

function getLocalRecommendedPersonaIds(project, rotation = Number(project.recommendationRefreshCount) || 0) {
  return recommendForProject(project, rotation).slice(0, 5).map((persona) => persona.id);
}

function applyRecommendedPersonaIds(project, ids, selectIfEmpty) {
  project.recommendedPersonaIds = ids;
  ensurePersonaInstances(project, ids);
  if (selectIfEmpty || project.selectedPersonaIds.length === 0) {
    project.selectedPersonaIds = [...ids];
  }
  syncRecommendedWithSelection(project);
  project.updatedAt = new Date().toISOString();
}

function syncRecommendedWithSelection(project, focusedId = "") {
  if (!project) return;
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const selectedIds = normalizePersonaIdList(project.selectedPersonaIds, validIds);
  const recommendedIds = normalizePersonaIdList(project.recommendedPersonaIds, validIds);
  const nextIds = [];
  const add = (id) => {
    if (validIds.has(id) && !nextIds.includes(id) && nextIds.length < 5) nextIds.push(id);
  };
  if (selectedIds.includes(focusedId)) add(focusedId);
  selectedIds.forEach(add);
  recommendedIds.forEach(add);
  project.selectedPersonaIds = selectedIds.slice(0, 5);
  project.recommendedPersonaIds = nextIds;
  ensurePersonaInstances(project, nextIds);
}

function normalizePersonaIdList(ids, validIds) {
  return (Array.isArray(ids) ? ids : [])
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
}

function normalizeRecommendedPersonaIds(input, fallbackIds, project, rotation = 0) {
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const rawIds = Array.isArray(input && input.personaIds) ? input.personaIds : [];
  const ids = rawIds
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
  fallbackIds.forEach((id) => {
    if (ids.length < 5 && validIds.has(id) && !ids.includes(id)) ids.push(id);
  });
  return diversifyPersonaIds(ids, fallbackIds, project, rotation).slice(0, 5);
}

function applyRecommendedPersonaDetails(project, ids, aiResult) {
  if (!project.personaPatches) project.personaPatches = {};
  if (!project.personaPatchMeta) project.personaPatchMeta = {};
  const suggestions = normalizeDetailedInfoSuggestions(aiResult);
  ids.forEach((id) => {
    const current = String(project.personaPatches[id] || "").trim();
    if (current && !shouldReplacePersonaDetail(project, id, current)) return;
    const persona = getPersonaById(id);
    const suggested = suggestions.get(id) || buildLocalDetailedInfoSuggestion(persona, project);
    if (suggested) {
      project.personaPatches[id] = suggested;
      project.personaPatchMeta[id] = {
        source: suggestions.has(id) ? "gemini_auto" : "local_auto",
        generatedAt: new Date().toISOString()
      };
    }
  });
}

function shouldReplacePersonaDetail(project, id, current) {
  const meta = project.personaPatchMeta && project.personaPatchMeta[id];
  if (meta && String(meta.source || "").includes("auto")) return true;
  return isLegacyAutoPersonaDetail(current);
}

function isLegacyAutoPersonaDetail(value) {
  const text = String(value || "").trim();
  if (!text) return false;
  return (text.includes(" evaluating ") && text.includes("Needs proof")) ||
    (text.includes(" 입장에서 ") && text.includes("검토합니다") && text.includes("근거가 필요합니다"));
}

function normalizeDetailedInfoSuggestions(input) {
  const validIds = new Set(getLibrary().map((persona) => persona.id));
  const map = new Map();
  const rows = Array.isArray(input && input.detailedInfoSuggestions) ? input.detailedInfoSuggestions : [];
  rows.forEach((row) => {
    const personaId = String(row && row.personaId || "").trim();
    const detailedInfo = String(row && row.detailedInfo || "").trim();
    if (validIds.has(personaId) && detailedInfo && !isLowQualityAutoDetail(detailedInfo)) map.set(personaId, detailedInfo);
  });
  return map;
}

function isLowQualityAutoDetail(value) {
  const text = String(value || "").trim();
  return isLegacyAutoPersonaDetail(text) ||
    text.includes("검토합니다") ||
    text.includes("근거가 필요합니다") ||
    text.includes(" evaluating ") ||
    text.includes("Needs proof");
}

function buildLocalDetailedInfoSuggestion(persona, project) {
  if (!persona) return "";
  const projectKind = inferProjectKind(project);
  if (projectKind === "space_rental") return buildPersonaInstanceSpaceRentalDetail(persona, project);
  return buildPersonaInstanceGeneralDetail(persona, project);
}

function inferProjectKind(project) {
  const text = [
    project.name,
    project.audience,
    project.problem,
    project.solution,
    project.alternative,
    project.narrative,
    project.summary && project.summary.oneLine,
    project.summary && project.summary.solution
  ].join(" ").toLowerCase();
  const readableSpaceKeywords = ["space", "venue", "room", "rental", "rent", "booking", "reservation", "studio", "practice room", "공간", "대여", "대관", "예약", "연습실", "합주실", "스튜디오", "파티룸", "공유공간"];
  if (readableSpaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
  const spaceKeywords = ["space", "venue", "room", "rental", "rent", "booking", "공간", "대여", "대관", "예약", "연습실", "합주실", "스튜디오", "파티룸"];
  if (spaceKeywords.some((keyword) => text.includes(keyword))) return "space_rental";
  return "general";
}

function buildSpaceRentalDetail(persona) {
  const lang = currentLang();
  const personaText = [
    persona.id,
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();

  const has = (...keywords) => keywords.some((keyword) => personaText.includes(keyword));
  if (has("legal", "counsel", "privacy", "compliance", "procurement", "enterprise")) {
    return lang === "ko"
      ? "기업 행사나 촬영 공간을 대관하기 전에 계약 조건, 책임 범위, 개인정보 처리, 취소 규정을 검토하는 사내 법무/조달 담당자."
      : "In-house legal or procurement lead reviewing venue rental contracts, liability, data handling, cancellation terms, and vendor risk before a company event or shoot.";
  }
  if (has("indie", "founder", "startup", "creator", "streamer", "game", "content")) {
    return lang === "ko"
      ? "사이드 프로젝트를 운영하면서 주말에는 밴드 리더로 합주 공간을 찾는 사용자. 저렴하고 바로 예약 가능한 연습실과 장비 정보를 중요하게 봅니다."
      : "Side-project builder who also leads a weekend band and needs affordable rehearsal space with clear equipment, availability, and instant booking.";
  }
  if (has("student", "teen", "education", "teacher", "learner")) {
    return lang === "ko"
      ? "동아리 모임, 스터디, 발표 연습을 위한 공간을 예산 안에서 찾는 사용자. 위치, 가격, 예약 규칙이 단순해야 안심합니다."
      : "Budget-conscious user looking for club, study, or presentation-practice space where location, price, and booking rules are easy to understand.";
  }
  if (has("smb", "owner", "restaurant", "retail", "salon", "local", "hospitality", "fitness", "real estate")) {
    return lang === "ko"
      ? "영업 외 시간의 매장, 스튜디오, 살롱, 운동 공간을 단기 대여 수익으로 연결하고 싶은 공간 소유자. 파손, 노쇼, 정산 리스크를 걱정합니다."
      : "Local space owner who wants to earn from an unused shop, studio, salon, or class space during off-hours while managing damage, no-show, and payout risk.";
  }
  if (has("operations", "manager", "warehouse", "support", "admin")) {
    return lang === "ko"
      ? "팀 워크숍이나 교육 장소를 반복적으로 예약해야 하는 운영 담당자. 접근성, 수용 인원, 이용 규칙, 현장 지원 여부를 빠르게 비교해야 합니다."
      : "Operations owner repeatedly booking workshop or training venues and comparing accessibility, capacity, rules, and on-site support quickly.";
  }
  return lang === "ko"
    ? `${persona.context || persona.name}로서 모임, 촬영, 워크숍, 연습에 맞는 검증된 공간을 찾는 사용자. 가격, 위치, 이용 조건이 명확해야 전환합니다.`
    : `${persona.context || persona.name} looking for a vetted space for a meetup, shoot, workshop, or practice session where price, location, and usage rules are clear.`;
}

function buildGeneralPersonaDetail(persona, project) {
  const summary = getSummaryView(project);
  const projectLabel = compactLine((summary && summary.solution) || project.name || project.problem || t("project.untitled"));
  if (currentLang() === "ko") {
    return `${persona.context || persona.name}로서 ${projectLabel}을 실제 업무나 생활 흐름에 적용해보려는 사용자. ${compactLine(persona.pain || persona.summary)} 문제가 줄어드는지 구체적 사례로 확인하려 합니다.`;
  }
  return `${persona.context || persona.name} trying to place ${projectLabel} into a real work or life routine, looking for concrete proof that it reduces ${compactLine(persona.pain || persona.summary)}.`;
}

function buildPersonaInstanceSpaceRentalDetail(persona, project) {
  const lang = currentLang();
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const subjectName = `${displayName} 씨는`;
  const personaText = [
    persona.id,
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    view.name,
    view.context,
    view.summary,
    view.goal,
    view.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();
  const has = (...keywords) => keywords.some((keyword) => personaText.includes(keyword));
  if (has("legal", "counsel", "compliance", "procurement", "government")) {
    return lang === "ko"
      ? `${subjectName} 회사 워크숍이나 촬영 공간을 대관하기 전에 계약 조건, 책임 범위, 개인정보 처리, 취소 규정을 검토하는 사내 법무/조달 담당자입니다.`
      : `${displayName} is an in-house legal or procurement lead reviewing venue rental contracts, liability, data handling, cancellation terms, and vendor risk before a company event or shoot.`;
  }
  if (has("indie", "founder", "startup", "creator", "streamer", "game", "content")) {
    return lang === "ko"
      ? `${subjectName} 사이드 프로젝트를 운영하면서 주말에는 밴드 리더로 활동합니다. 합주 공간이 자주 필요하지만 가격, 장비, 예약 가능 시간이 한눈에 보이지 않아 예약을 미루곤 합니다.`
      : `${displayName} is a side-project builder who also leads a weekend band and needs affordable rehearsal space with clear equipment, availability, and instant booking.`;
  }
  if (has("student", "teen", "education", "teacher", "learner")) {
    return lang === "ko"
      ? `${subjectName} 동아리 모임이나 발표 연습을 위한 공간을 예산 안에서 찾습니다. 위치, 가격, 이용 규칙이 단순해야 팀원들을 설득할 수 있습니다.`
      : `${displayName} is a budget-conscious user looking for club, study, or presentation-practice space where location, price, and booking rules are easy to understand.`;
  }
  if (has("smb", "owner", "restaurant", "retail", "salon", "local", "hospitality", "fitness", "real estate")) {
    return lang === "ko"
      ? `${subjectName} 비어 있는 매장, 스튜디오, 살롱, 클래스 공간을 유휴 시간대 수익으로 연결하고 싶어 합니다. 다만 공간 파손, 노쇼, 정산 지연이 가장 큰 걱정입니다.`
      : `${displayName} is a local space owner who wants to earn from an unused shop, studio, salon, or class space during off-hours while managing damage, no-show, and payout risk.`;
  }
  if (has("operations", "manager", "warehouse", "support", "admin")) {
    return lang === "ko"
      ? `${subjectName} 워크숍이나 교육 장소를 반복적으로 예약하는 운영 담당자입니다. 접근성, 수용 인원, 이용 규칙, 현장 지원 여부를 빠르게 비교해야 합니다.`
      : `${displayName} is an operations owner repeatedly booking workshop or training venues and comparing accessibility, capacity, rules, and on-site support quickly.`;
  }
  return lang === "ko"
    ? `${subjectName} ${view.context || view.name} 맥락에서 모임, 촬영, 워크숍, 연습에 맞는 검증된 공간을 찾습니다. 가격, 위치, 이용 조건이 명확해야 전환합니다.`
    : `${displayName} is ${view.context || view.name} looking for a vetted space for a meetup, shoot, workshop, or practice session where price, location, and usage rules are clear.`;
}

function buildPersonaInstanceGeneralDetail(persona, project) {
  const summary = getSummaryView(project);
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const subjectName = `${displayName} 씨는`;
  const projectLabel = compactLine((summary && summary.solution) || project.name || project.problem || t("project.untitled"));
  if (currentLang() === "ko") {
    return `${subjectName} ${view.context || view.name} 맥락에서 ${projectLabel}을 실제 업무나 생활 흐름에 적용해보려는 사용자입니다. ${compactLine(view.pain || view.summary)} 문제가 줄어드는지 구체적인 사례로 확인하려 합니다.`;
  }
  return `${displayName} is ${view.context || view.name} trying to place ${projectLabel} into a real work or life routine, looking for concrete proof that it reduces ${compactLine(view.pain || view.summary)}.`;
}

function diversifyPersonaIds(candidateIds, fallbackIds, project, rotation = 0) {
  const validIds = new Set(getLibrary(project).map((persona) => persona.id));
  const orderedIds = [...candidateIds, ...fallbackIds]
    .map((id) => String(id || "").trim())
    .filter((id, index, list) => validIds.has(id) && list.indexOf(id) === index);
  const scored = orderedIds.map((id, index) => {
    const persona = getPersonaById(id, project);
    return {
      persona,
      score: 100 - index * 3 + (hashString(`${project.id}|${rotation}|${id}|normalize`) % 7)
    };
  }).filter((item) => item.persona);
  return selectDiversePersonas(scored, 5, rotation).map((persona) => persona.id);
}

function recommendForProject(project, rotation = 0) {
  const text = [
    project.name,
    project.audience,
    project.problem,
    project.solution,
    project.pricing,
    project.alternative,
    project.narrative,
    project.summary && project.summary.oneLine,
    project.summary && project.summary.solution
  ].join(" ").toLowerCase();
  const completed = estimateProjectCompleteness(project);
  const scored = getLibrary(project)
    .map((persona, index) => {
      let score = 0;
      (persona.tags || []).forEach((tag) => {
        if (text.includes(tag)) score += 14;
      });
      if (text.includes("ai") && ["PP-001", "PP-004", "PP-023", "PP-037", "PP-047"].includes(persona.id)) score += 9;
      if (text.includes("landing") && ["PP-003", "PP-005", "PP-009", "PP-038"].includes(persona.id)) score += 9;
      if ((text.includes("local") || text.includes("공간") || text.includes("대여") || text.includes("대관")) && ["PP-007", "PP-029", "PP-030", "PP-031", "PP-033", "PP-049"].includes(persona.id)) score += 9;
      if (text.includes("privacy") && ["PP-020", "PP-021", "PP-032", "PP-038"].includes(persona.id)) score += 9;
      if ((text.includes("space") || text.includes("venue") || text.includes("rental") || text.includes("booking") || text.includes("연습실") || text.includes("합주실")) && ["PP-007", "PP-020", "PP-024", "PP-029", "PP-030", "PP-031", "PP-033", "PP-036", "PP-038", "PP-049"].includes(persona.id)) score += 12;
      score += completed / 10;
      score += (hashString(`${project.id}-${persona.id}`) % 7) - index / 100;
      score += (hashString(`${project.id}-${rotation}-${persona.id}`) % 13) - 6;
      return { persona, score };
    });
  return selectDiversePersonas(scored, 5, rotation);
}

function selectDiversePersonas(scored, count, rotation = 0) {
  const pool = [...scored].sort((a, b) => b.score - a.score);
  const selected = [];
  while (selected.length < count && pool.length) {
    let bestIndex = 0;
    let bestValue = -Infinity;
    pool.forEach((item, index) => {
      const category = getPersonaCategory(item.persona);
      const categoryCount = selected.filter((persona) => getPersonaCategory(persona) === category).length;
      const riskCount = selected.filter((persona) => persona.risk === item.persona.risk).length;
      const adoptionCount = selected.filter((persona) => persona.adoption === item.persona.adoption).length;
      const priceCount = selected.filter((persona) => persona.price === item.persona.price).length;
      const rotationJitter = hashString(`${rotation}|${item.persona.id}|${index}`) % 5;
      const adjustedScore = item.score - categoryCount * 18 - riskCount * 4 - adoptionCount * 3 - priceCount * 2 + rotationJitter;
      if (adjustedScore > bestValue) {
        bestValue = adjustedScore;
        bestIndex = index;
      }
    });
    const [picked] = pool.splice(bestIndex, 1);
    selected.push(picked.persona);
  }
  return selected;
}

function getPersonaCategory(persona) {
  const text = [
    persona.name,
    persona.context,
    persona.summary,
    persona.goal,
    persona.pain,
    ...(persona.tags || [])
  ].join(" ").toLowerCase();
  const has = (...keywords) => keywords.some((keyword) => text.includes(keyword));
  if (has("devops", "developer", "api", "technical", "infra", "data", "ml")) return "technical";
  if (has("legal", "privacy", "compliance", "procurement", "government", "security")) return "governance";
  if (has("growth", "marketing", "sales", "conversion", "ecommerce", "ads")) return "growth-sales";
  if (has("product", "research", "ux", "accessibility", "evidence", "roadmap")) return "product-research";
  if (has("smb", "local", "restaurant", "retail", "salon", "real estate", "fitness", "hospitality")) return "local-operator";
  if (has("creator", "content", "community", "game", "streaming")) return "creator-community";
  if (has("student", "education", "teacher", "learner", "career", "teen", "senior", "consumer", "family", "travel")) return "consumer-life";
  if (has("operations", "warehouse", "support", "hr", "finance", "executive", "consulting")) return "business-ops";
  if (has("investor", "mentor", "startup", "founder", "indie")) return "startup-strategy";
  return "general";
}

function togglePersona(id) {
  const project = getActiveProject();
  const selected = new Set(project.selectedPersonaIds);
  if (selected.has(id)) {
    selected.delete(id);
  } else {
    if (selected.size >= 5) {
      showToast(t("toast.limit"));
      return;
    }
    selected.add(id);
    ensurePersonaInstances(project, [id]);
  }
  project.selectedPersonaIds = Array.from(selected);
  syncRecommendedWithSelection(project, id);
  project.updatedAt = new Date().toISOString();
  saveState();
  renderPersonas();
  renderProjectChrome();
  renderWorkspace();
}

async function runValidation() {
  const project = getActiveProject();
  if (!project.summary) {
    showToast(t("toast.summaryFirst"));
    setStep("define");
    return;
  }
  if (project.selectedPersonaIds.length < 3) {
    showToast(t("toast.selectThree"));
    setStep("personas");
    return;
  }
  setButtonBusy(els.runValidation, true);
  document.body.classList.add("is-busy");
  const stages = [
    { label: t("progress.queue"), value: 12 },
    { label: t("progress.context"), value: 32 },
    { label: t("progress.validation"), value: 62 },
    { label: t("progress.insight"), value: 86 },
    { label: t("progress.completed"), value: 100 }
  ];
  const selectedPersonas = project.selectedPersonaIds.map(getPersonaById).filter(Boolean);
  const aiValidation = requestLocalAi("persona-validation", {
    lang: currentLang(),
    project: getProjectAiPayload(project),
    personas: selectedPersonas.map((persona) => getPersonaAiPayload(persona, project))
  });

  updateProgress(stages[0]);
  await delay(420);
  updateProgress(stages[1]);
  await delay(420);
  updateProgress(stages[2]);
  await delay(420);
  updateProgress(stages[3]);

  const feedback = normalizeValidationFeedback(await aiValidation, project) ||
    project.selectedPersonaIds.map((id, index) => generateFeedback(getPersonaById(id), project, index));
  const run = {
    id: `run-${Date.now()}`,
    status: "completed",
    createdAt: new Date().toISOString(),
    feedback
  };
  updateProgress(stages[4]);
  project.validationRuns.unshift(run);
  project.insights.unshift(...extractInsights(project, run));
  project.updatedAt = new Date().toISOString();
  saveState();
  setButtonBusy(els.runValidation, false);
  document.body.classList.remove("is-busy");
  render();
  showToast(t("toast.validationSaved"));
}

function updateProgress(stage) {
  if (!stage) return;
  els.progressStage.textContent = stage.label;
  els.progressValue.textContent = `${stage.value}%`;
  els.progressBar.style.width = `${stage.value}%`;
  const track = els.progressBar.closest(".progress-track");
  track.setAttribute("aria-valuenow", String(stage.value));
}

function generateFeedback(persona, project, index) {
  const completeness = estimateProjectCompleteness(project);
  const personaBias = hashString(`${persona.id}-${project.id}`) % 19;
  const riskDrag = persona.risk === "low" ? -9 : persona.risk === "medium" ? -2 : 5;
  const priceDrag = project.pricing && persona.price === "high" ? -7 : 0;
  const proofBonus = project.alternative ? 6 : -4;
  const personaDetails = getPersonaDetailsForProject(persona, project);
  const detailBonus = personaDetails ? 6 : 0;
  const score = clamp(43 + Math.round(completeness / 5) + personaBias + riskDrag + priceDrag + proofBonus + detailBonus - index, 18, 94);
  const intent = score >= 78 ? "strong_yes" : score >= 64 ? "weak_yes" : score >= 48 ? "unsure" : score >= 34 ? "weak_no" : "strong_no";
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : project.solution || t("feedback.defaultFact");
  const audience = summary ? summary.audience : project.audience || t("feedback.defaultAudience");
  const alternative = summary ? summary.alternative : project.alternative || t("feedback.defaultAlternative");
  const instance = getPersonaInstance(project, persona.id);
  const displayName = getPersonaDisplayName(persona, project);
  const personaView = getPersonaLocalizedView(persona);
  return {
    id: `fb-${persona.id}-${Date.now()}-${index}`,
    personaId: persona.id,
    personaInstanceId: instance ? instance.id : "",
    personaDisplayName: displayName,
    personaBaseName: personaView.name,
    personaCanonicalName: persona.name,
    lang: currentLang(),
    score,
    intent,
    urgency: score > 70 ? "high" : score > 48 ? "medium" : "low",
    confidence: completeness > 78 ? "high" : completeness > 48 ? "medium" : "low",
    verdict: buildVerdict(persona, intent, project),
    adoptReason: buildAdoptReason(persona, fact, personaDetails),
    rejectReason: buildRejectReason(persona, alternative, personaDetails),
    unansweredQuestion: buildQuestion(persona, audience, personaDetails),
    improvement: buildImprovement(persona, personaDetails),
    competitorComparison: alternative,
    citedFact: fact
  };
}

function normalizeValidationFeedback(input, project) {
  if (!input || typeof input !== "object" || !Array.isArray(input.feedback)) return null;
  const byPersona = new Map(input.feedback.map((item) => [String(item.personaId || "").trim(), item]));
  const feedback = project.selectedPersonaIds.map((id, index) => {
    const persona = getPersonaById(id);
    if (!persona) return null;
    const fallback = generateFeedback(persona, project, index);
    const item = byPersona.get(id);
    if (!item || typeof item !== "object") return fallback;
    const score = clamp(Math.round(Number(item.score) || fallback.score), 0, 100);
    const intent = normalizeEnum(item.intent, ["strong_yes", "weak_yes", "unsure", "weak_no", "strong_no"], intentFromScore(score));
    const urgency = normalizeEnum(item.urgency, ["low", "medium", "high"], fallback.urgency);
    const confidence = normalizeEnum(item.confidence, ["low", "medium", "high"], fallback.confidence);
    return {
      ...fallback,
      source: "gemini",
      score,
      intent,
      urgency,
      confidence,
      verdict: String(item.verdict || fallback.verdict).trim(),
      adoptReason: String(item.adoptReason || fallback.adoptReason).trim(),
      rejectReason: String(item.rejectReason || fallback.rejectReason).trim(),
      unansweredQuestion: String(item.unansweredQuestion || fallback.unansweredQuestion).trim(),
      improvement: String(item.improvement || fallback.improvement).trim(),
      competitorComparison: String(item.competitorComparison || fallback.competitorComparison).trim(),
      citedFact: String(item.citedFact || fallback.citedFact).trim()
    };
  }).filter(Boolean);
  return feedback.length ? feedback : null;
}

function normalizeEnum(value, allowed, fallback) {
  const normalized = String(value || "").trim();
  return allowed.includes(normalized) ? normalized : fallback;
}

function intentFromScore(score) {
  if (score >= 78) return "strong_yes";
  if (score >= 64) return "weak_yes";
  if (score >= 48) return "unsure";
  if (score >= 34) return "weak_no";
  return "strong_no";
}

function buildVerdict(persona, intent, project = getActiveProject()) {
  return `${getPersonaDisplayName(persona, project)}: ${t(`feedback.verdict.${intent}`)}`;
}

function getPersonaDetailsForProject(persona, project) {
  if (!persona || !project || !project.personaPatches) return "";
  return String(project.personaPatches[persona.id] || "").trim();
}

function buildAdoptReason(persona, fact, personaDetails) {
  const base = t("feedback.adopt", { goal: getPersonaLocalizedField(persona, "goal"), fact: compactLine(fact) });
  if (!personaDetails) return base;
  return `${base} ${t("feedback.detailAdopt", { detail: compactLine(personaDetails) })}`;
}

function buildRejectReason(persona, alternative, personaDetails) {
  const base = t("feedback.reject", { pain: getPersonaLocalizedField(persona, "pain"), alternative: compactLine(alternative) });
  if (!personaDetails) return base;
  return `${base} ${t("feedback.detailReject", { detail: compactLine(personaDetails) })}`;
}

function buildQuestion(persona, audience, personaDetails = "") {
  if (personaDetails) return t("feedback.questionDetail", { detail: compactLine(personaDetails) });
  if (persona.risk === "low") return t("feedback.questionRisk", { audience });
  if (persona.price === "high") return t("feedback.questionPrice");
  if (persona.adoption === "early") return t("feedback.questionEarly");
  return t("feedback.questionDefault");
}

function buildImprovement(persona, personaDetails = "") {
  if (personaDetails) return t("feedback.improveDetail", { detail: compactLine(personaDetails) });
  if ((persona.tags || []).includes("privacy")) return t("feedback.improvePrivacy");
  if ((persona.tags || []).includes("conversion")) return t("feedback.improveConversion");
  if ((persona.tags || []).includes("developer")) return t("feedback.improveDeveloper");
  if ((persona.tags || []).includes("local")) return t("feedback.improveLocal");
  if ((persona.tags || []).includes("accessibility")) return t("feedback.improveAccessibility");
  return t("feedback.improveDefault");
}

function getFeedbackView(feedback, persona, project) {
  if (!persona || feedback.source === "gemini") {
    return {
      verdict: feedback.verdict || (persona ? buildVerdict(persona, feedback.intent, project) : feedback.personaId),
      adoptReason: feedback.adoptReason || "",
      rejectReason: feedback.rejectReason || "",
      unansweredQuestion: feedback.unansweredQuestion || "",
      improvement: feedback.improvement || ""
    };
  }
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : feedback.citedFact || project.solution || t("feedback.defaultFact");
  const audience = summary ? summary.audience : project.audience || t("feedback.defaultAudience");
  const alternative = summary ? summary.alternative : feedback.competitorComparison || project.alternative || t("feedback.defaultAlternative");
  const personaDetails = getPersonaDetailsForProject(persona, project);
  return {
    verdict: buildVerdict(persona, feedback.intent, project),
    adoptReason: buildAdoptReason(persona, fact, personaDetails),
    rejectReason: buildRejectReason(persona, alternative, personaDetails),
    unansweredQuestion: buildQuestion(persona, audience, personaDetails),
    improvement: buildImprovement(persona, personaDetails)
  };
}

function extractInsights(project, run) {
  const sorted = [...run.feedback].sort((a, b) => a.score - b.score);
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];
  const lowPersona = getPersonaById(lowest.personaId);
  const highPersona = getPersonaById(highest.personaId);
  const lowName = lowPersona ? getPersonaDisplayName(lowPersona, project) : lowest.personaDisplayName || lowest.personaId;
  const highName = highPersona ? getPersonaDisplayName(highPersona, project) : highest.personaDisplayName || highest.personaId;
  return [
    {
      id: `ins-${Date.now()}-risk`,
      kind: "risk",
      projectId: project.id,
      sourceType: "validation",
      personaIds: [lowest.personaId],
      claim: t("insight.riskClaim", { name: lowName }),
      evidence: [lowest.rejectReason, lowest.unansweredQuestion],
      impact: lowest.score < 45 ? "high" : "medium",
      confidence: lowest.confidence,
      recommendedAction: lowest.improvement,
      status: "new"
    },
    {
      id: `ins-${Date.now()}-pull`,
      kind: "pull",
      projectId: project.id,
      sourceType: "validation",
      personaIds: [highest.personaId],
      claim: t("insight.pullClaim", { name: highName }),
      evidence: [highest.adoptReason],
      impact: highest.score > 72 ? "high" : "medium",
      confidence: highest.confidence,
      recommendedAction: t("insight.pullAction"),
      status: "new"
    }
  ];
}

function getInsightView(insight) {
  const project = getActiveProject();
  const persona = getPersonaById((insight.personaIds || [])[0]);
  if (insight.kind === "risk" && persona) {
    return {
      claim: t("insight.riskClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: buildImprovement(persona)
    };
  }
  if (insight.kind === "pull" && persona) {
    return {
      claim: t("insight.pullClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: t("insight.pullAction")
    };
  }
  if (insight.kind === "interview" && persona) {
    return {
      claim: t("insight.interviewClaim", { name: getPersonaDisplayName(persona, project) }),
      recommendedAction: insight.recommendedAction || ""
    };
  }
  return {
    claim: insight.claim || "",
    recommendedAction: insight.recommendedAction || ""
  };
}

function openPersonaDetail(id) {
  const persona = getPersonaById(id);
  if (!persona) return;
  const project = getActiveProject();
  if (ensurePersonaInstances(project, [id])) saveState();
  const displayName = getPersonaDisplayName(persona, project);
  const view = getPersonaLocalizedView(persona);
  const patch = project.personaPatches[id] || "";
  els.personaDialogContent.innerHTML = `
    <div class="persona-detail">
      <div>${renderAvatar(persona, displayName)}</div>
      <div>
        <p class="eyebrow">${escapeHTML(persona.id)} / ${escapeHTML(view.name)} / ${escapeHTML(persona.identityLocked === false ? t("persona.customBadge") : t("persona.lockedPreset"))}</p>
        <h2>${escapeHTML(displayName)}</h2>
        <dl class="detail-list">
          <div><dt>${escapeHTML(t("persona.ageBand"))}</dt><dd>${escapeHTML(view.age)}</dd></div>
          <div><dt>${escapeHTML(t("persona.gender"))}</dt><dd>${escapeHTML(view.gender)}</dd></div>
          <div><dt>${escapeHTML(t("persona.context"))}</dt><dd>${escapeHTML(view.context)}</dd></div>
          <div><dt>${escapeHTML(t("persona.goal"))}</dt><dd>${escapeHTML(view.goal)}</dd></div>
          <div><dt>${escapeHTML(t("persona.pain"))}</dt><dd>${escapeHTML(view.pain)}</dd></div>
          <div><dt>${escapeHTML(t("persona.decision"))}</dt><dd>${escapeHTML(view.summary)}</dd></div>
        </dl>
      </div>
    </div>
    <label>
      <span>${escapeHTML(t("persona.patch"))}</span>
      <textarea id="personaPatchInput" rows="3" placeholder="${escapeHTML(t("persona.patchPlaceholder"))}">${escapeHTML(patch)}</textarea>
    </label>
    <div class="dialog-actions">
      <button class="btn secondary" type="button" id="clonePersona" data-persona-id="${escapeHTML(id)}">${escapeHTML(t("persona.clone"))}</button>
      <button class="btn primary" type="button" id="savePersonaPatch" data-persona-id="${escapeHTML(id)}">${escapeHTML(t("persona.savePatch"))}</button>
    </div>
  `;
  els.personaDialogContent.querySelector("#savePersonaPatch").addEventListener("click", (event) => {
    const personaId = event.currentTarget.dataset.personaId;
    project.personaPatches[personaId] = els.personaDialogContent.querySelector("#personaPatchInput").value.trim();
    if (!project.personaPatchMeta) project.personaPatchMeta = {};
    project.personaPatchMeta[personaId] = {
      source: "user",
      updatedAt: new Date().toISOString()
    };
    project.updatedAt = new Date().toISOString();
    saveState();
    els.personaDialog.close();
    renderPersonas();
    renderValidation();
    renderInsightsAndMemos();
    showToast(t("toast.patchSaved"));
  });
  els.personaDialogContent.querySelector("#clonePersona").addEventListener("click", (event) => {
    const source = getPersonaById(event.currentTarget.dataset.personaId);
    if (createCustomPersonaFrom(source)) els.personaDialog.close();
  });
  showDialog(els.personaDialog);
}

function createCustomPersona() {
  const project = getActiveProject();
  if (project.selectedPersonaIds.length >= 5) {
    showToast(t("toast.limit"));
    return;
  }
  const persona = {
    id: `CP-${Date.now().toString().slice(-6)}`,
    name: els.customName.value.trim(),
    age: els.customAge.value.trim(),
    gender: els.customGender.value.trim(),
    context: els.customOccupation.value.trim(),
    summary: t("custom.summary"),
    image: "",
    goal: els.customGoal.value.trim(),
    pain: els.customPain.value.trim(),
    risk: "medium",
    price: "medium",
    adoption: "pragmatic",
    tags: ["custom"],
    identityLocked: false,
    sourcePresetId: null
  };
  project.customPersonas.push(persona);
  project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
  ensurePersonaInstances(project, [persona.id]);
  syncRecommendedWithSelection(project, persona.id);
  saveState();
  els.customPersonaForm.reset();
  els.customDialog.close();
  renderPersonas();
  renderProjectChrome();
  showToast(t("toast.customCreated"));
}

function createCustomPersonaFrom(source) {
  if (!source) return false;
  const project = getActiveProject();
  if (project.selectedPersonaIds.length >= 5) {
    showToast(t("toast.limit"));
    return false;
  }
  const sourceView = getPersonaLocalizedView(source);
  const persona = {
    ...source,
    id: `CP-${Date.now().toString().slice(-6)}`,
    name: `${sourceView.name || source.name} ${t("custom.copySuffix")}`,
    image: "",
    identityLocked: false,
    sourcePresetId: source.id
  };
  project.customPersonas.push(persona);
  project.selectedPersonaIds = appendSelectedPersona(project.selectedPersonaIds, persona.id);
  ensurePersonaInstances(project, [persona.id]);
  syncRecommendedWithSelection(project, persona.id);
  saveState();
  renderPersonas();
  renderProjectChrome();
  showToast(t("toast.customCopy"));
  return true;
}

function openInterview(personaId) {
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const feedback = latestRun && latestRun.feedback.find((item) => item.personaId === personaId);
  const persona = getPersonaById(personaId);
  if (!feedback || !persona) return;
  const displayName = getPersonaDisplayName(persona, project);
  currentInterview = {
    projectId: project.id,
    personaId,
    feedbackId: feedback.id,
    messages: [
      { role: "persona", content: t("interview.start", { name: displayName, question: getFeedbackView(feedback, persona, project).unansweredQuestion }) }
    ]
  };
  renderInterview(feedback, persona);
  showDialog(els.interviewDialog);
  els.interviewInput.focus();
}

function renderInterview(feedback, persona) {
  const project = getActiveProject();
  const view = getFeedbackView(feedback, persona, project);
  const displayName = getPersonaDisplayName(persona, project);
  els.interviewHeader.innerHTML = `
    <p class="eyebrow">${escapeHTML(persona.id)} ${escapeHTML(t("interview.followUp"))}</p>
    <h2>${escapeHTML(displayName)}</h2>
    <p>${escapeHTML(view.verdict)}</p>
  `;
  els.messageList.innerHTML = currentInterview.messages.map((message) => `
    <div class="message ${message.role === "user" ? "user" : "persona"}">${escapeHTML(message.content)}</div>
  `).join("");
  els.messageList.classList.toggle("is-compact", currentInterview.messages.length <= 1);
  els.messageList.scrollTop = els.messageList.scrollHeight;
}

async function sendInterviewMessage() {
  if (!currentInterview) return;
  const question = els.interviewInput.value.trim();
  if (!question) return;
  const project = getActiveProject();
  const latestRun = getLatestRun(project);
  const feedback = latestRun.feedback.find((item) => item.personaId === currentInterview.personaId);
  const persona = getPersonaById(currentInterview.personaId);
  currentInterview.messages.push({ role: "user", content: question });
  const displayName = getPersonaDisplayName(persona, project);
  const pendingMessage = { role: "persona", content: t("interview.thinking", { name: displayName }), pending: true };
  currentInterview.messages.push(pendingMessage);
  els.interviewInput.value = "";
  renderInterview(feedback, persona);
  setButtonBusy(els.sendInterview, true);
  els.interviewInput.disabled = true;
  const messages = currentInterview.messages
    .filter((message) => !message.pending)
    .map((message) => ({ role: message.role, content: message.content }));
  const aiReply = await requestLocalAi("persona-interview", {
    lang: currentLang(),
    project: getProjectAiPayload(project),
    persona: getPersonaAiPayload(persona, project),
    feedback: getFeedbackAiPayload(feedback, persona, project),
    messages
  });
  pendingMessage.content = normalizeInterviewReply(aiReply) || buildInterviewReply(question, persona, feedback, project);
  delete pendingMessage.pending;
  setButtonBusy(els.sendInterview, false);
  els.interviewInput.disabled = false;
  renderInterview(feedback, persona);
  els.interviewInput.focus();
}

function normalizeInterviewReply(input) {
  if (typeof input === "string") return input.trim();
  if (!input || typeof input !== "object") return "";
  return String(input.reply || "").trim();
}

function buildInterviewReply(question, persona, feedback, project) {
  const displayName = getPersonaDisplayName(persona, project);
  const lower = question.toLowerCase();
  const view = getFeedbackView(feedback, persona, project);
  const personaView = getPersonaLocalizedView(persona);
  const summary = getSummaryView(project);
  const fact = summary ? summary.solution : project.solution || t("feedback.defaultFact");
  if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("가격") || lower.includes("비용")) {
    return t("interview.replyPrice", { name: displayName, question: view.unansweredQuestion });
  }
  if (lower.includes("why") || lower.includes("reject") || lower.includes("왜") || lower.includes("거절")) {
    return t("interview.replyWhy", { name: displayName, goal: personaView.goal, pain: personaView.pain.toLowerCase() });
  }
  if (lower.includes("improve") || lower.includes("change") || lower.includes("개선") || lower.includes("변경")) {
    return t("interview.replyImprove", { name: displayName, improvement: view.improvement, fact: compactLine(fact) });
  }
  return t("interview.replyDefault", { name: displayName, adoptReason: view.adoptReason, rejectReason: view.rejectReason });
}

async function closeInterviewWithSummary() {
  if (!currentInterview) return;
  const project = getActiveProject();
  const persona = getPersonaById(currentInterview.personaId);
  const latestRun = getLatestRun(project);
  const feedback = latestRun.feedback.find((item) => item.personaId === currentInterview.personaId);
  const messages = currentInterview.messages.map((message) => ({ role: message.role, content: message.content }));
  setButtonBusy(els.closeInterview, true);
  setButtonBusy(els.sendInterview, true);
  els.interviewInput.disabled = true;
  showProgressToast(t("toast.interviewSummarizing"));
  try {
    const aiSummary = await requestLocalAi("interview-summary", {
      lang: currentLang(),
      project: getProjectAiPayload(project),
      persona: getPersonaAiPayload(persona, project),
      feedback: getFeedbackAiPayload(feedback, persona, project),
      messages
    });
    const summary = normalizeInterviewSummary(aiSummary, currentInterview, persona, feedback, project) ||
      buildLocalInterviewSummary(currentInterview, persona, feedback, project);
    project.interviewSummaries.unshift(summary);
    project.insights.unshift({
      id: `ins-${Date.now()}-interview`,
      kind: "interview",
      projectId: project.id,
      sourceType: "interview",
      personaIds: [persona.id],
      claim: summary.insightClaim || t("insight.interviewClaim", { name: getPersonaDisplayName(persona, project) }),
      evidence: summary.evidence || [summary.summary, summary.strongestRemainingObjection],
      impact: summary.impact || "medium",
      confidence: summary.confidence || feedback.confidence,
      recommendedAction: summary.recommendedAction || summary.recommendedNextEdit,
      status: "new"
    });
    currentInterview = null;
    saveState();
    els.interviewDialog.close();
    setStep("interview");
    showToast(t("toast.interviewSummary"));
  } finally {
    hideProgressToast();
    setButtonBusy(els.closeInterview, false);
    setButtonBusy(els.sendInterview, false);
    els.interviewInput.disabled = false;
  }
}

function buildLocalInterviewSummary(interview, persona, feedback, project) {
  const userQuestions = interview.messages.filter((message) => message.role === "user").map((message) => message.content);
  const feedbackView = getFeedbackView(feedback, persona, project);
  return {
    id: `iv-${Date.now()}`,
    personaId: interview.personaId,
    createdAt: new Date().toISOString(),
    summary: t("interview.summary", { name: getPersonaDisplayName(persona, project), topic: userQuestions[0] || feedbackView.unansweredQuestion }),
    strongestRemainingObjection: feedbackView.rejectReason,
    recommendedNextEdit: feedbackView.improvement
  };
}

function normalizeInterviewSummary(input, interview, persona, feedback, project) {
  if (!input || typeof input !== "object") return null;
  const fallback = buildLocalInterviewSummary(interview, persona, feedback, project);
  const evidence = Array.isArray(input.evidence)
    ? input.evidence.map((item) => String(item || "").trim()).filter(Boolean).slice(0, 2)
    : [];
  return {
    ...fallback,
    source: "gemini",
    summary: String(input.summary || fallback.summary).trim(),
    strongestRemainingObjection: String(input.strongestRemainingObjection || fallback.strongestRemainingObjection).trim(),
    recommendedNextEdit: String(input.recommendedNextEdit || fallback.recommendedNextEdit).trim(),
    insightClaim: String(input.insightClaim || "").trim(),
    evidence: evidence.length ? evidence : [fallback.summary, fallback.strongestRemainingObjection],
    impact: normalizeEnum(input.impact, ["low", "medium", "high"], "medium"),
    confidence: normalizeEnum(input.confidence, ["low", "medium", "high"], feedback.confidence || "medium"),
    recommendedAction: String(input.recommendedAction || input.recommendedNextEdit || fallback.recommendedNextEdit).trim()
  };
}

function saveMemo() {
  const content = els.memoInput.value.trim();
  if (!content) return;
  const project = getActiveProject();
  project.memos.unshift({
    id: `memo-${Date.now()}`,
    content,
    createdAt: new Date().toISOString()
  });
  els.memoInput.value = "";
  project.updatedAt = new Date().toISOString();
  saveState();
  renderInsightsAndMemos();
  showToast(t("toast.memoSaved"));
}

function hydratePersonaLibrary() {
  window.setTimeout(() => {
    personaLibraryReady = true;
    renderPersonas();
  }, 620);
}

function appendSelectedPersona(selectedIds, personaId) {
  const next = selectedIds.filter((id) => id !== personaId);
  if (next.length >= 5) return [...selectedIds];
  next.push(personaId);
  return next;
}

function setButtonBusy(button, busy) {
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "open");
}

function getOpenDialog() {
  return [els.personaDialog, els.libraryDialog, els.customDialog, els.interviewDialog]
    .find((dialog) => dialog && dialog.open);
}

function showDialogToast(message, progress = false) {
  const dialog = getOpenDialog();
  if (!dialog) return;
  const body = dialog.querySelector(".dialog-body");
  if (!body) return;
  let node = body.querySelector(".dialog-toast");
  if (!node) {
    node = document.createElement("div");
    node.className = "dialog-toast";
    node.setAttribute("role", "status");
    node.setAttribute("aria-live", "polite");
    const closeButton = body.querySelector(".dialog-close");
    if (closeButton) closeButton.insertAdjacentElement("afterend", node);
    else body.prepend(node);
  }
  node.classList.toggle("is-progress", progress);
  node.classList.add("is-visible");
  node.innerHTML = progress
    ? `<span>${escapeHTML(message)}</span><span class="toast-progress" aria-hidden="true"><span></span></span>`
    : escapeHTML(message);
  window.clearTimeout(showDialogToast.timer);
  if (!progress) {
    showDialogToast.timer = window.setTimeout(() => node.remove(), 2600);
  }
}

function hideDialogToast(progressOnly = false) {
  document.querySelectorAll(".dialog-toast").forEach((node) => {
    if (!progressOnly || node.classList.contains("is-progress")) node.remove();
  });
}

function showToast(message) {
  els.toast.classList.remove("is-progress");
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showDialogToast(message);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
}

function showProgressToast(message) {
  window.clearTimeout(showToast.timer);
  els.toast.classList.add("is-visible", "is-progress");
  els.toast.innerHTML = `
    <span>${escapeHTML(message)}</span>
    <span class="toast-progress" aria-hidden="true"><span></span></span>
  `;
  showDialogToast(message, true);
}

function hideProgressToast() {
  if (!els.toast.classList.contains("is-progress")) return;
  els.toast.classList.remove("is-progress", "is-visible");
  els.toast.textContent = "";
  hideDialogToast(true);
}

function exportState() {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `persoracle-signal-lab-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast(t("toast.exported"));
}

function resetState() {
  const confirmed = window.confirm(t("confirm.reset"));
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  saveState();
  render();
  showToast(t("toast.reset"));
}

function estimateProjectCompleteness(project) {
  const fields = [project.name, project.audience, project.problem, project.solution, project.pricing, project.alternative];
  const filled = fields.filter((value) => value && value.trim().length > 0).length;
  const lengthScore = Math.min(30, Math.round(((project.problem || "").length + (project.solution || "").length) / 18));
  return clamp(10 + filled * 10 + lengthScore, 0, 92);
}

function getProjectSignal(project) {
  const latestRun = getLatestRun(project);
  return latestRun ? averageSignal(latestRun) : estimateProjectCompleteness(project);
}

function averageSignal(run) {
  if (!run || !run.feedback || !run.feedback.length) return 0;
  return Math.round(run.feedback.reduce((sum, item) => sum + item.score, 0) / run.feedback.length);
}

function getLatestRun(project) {
  return project.validationRuns && project.validationRuns[0];
}

function renderAvatar(persona, alt) {
  if (persona && persona.image) {
    return `<img src="${ASSET_BASE}${escapeHTML(persona.image)}" alt="${escapeHTML(alt)}" />`;
  }
  if (persona && persona.identityLocked === false) {
    return renderAnonymousAvatar(alt);
  }
  return `<span class="initials" aria-label="${escapeHTML(alt)}">${escapeHTML(getInitials(alt))}</span>`;
}

function renderAnonymousAvatar(alt) {
  return `
    <span class="anonymous-avatar" aria-label="${escapeHTML(alt)}">
      <span class="anonymous-head" aria-hidden="true"></span>
      <span class="anonymous-shoulders" aria-hidden="true"></span>
    </span>
  `;
}

function getInitials(name) {
  return String(name || "P")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatIntent(intent) {
  return t(`intent.${intent}`);
}

function formatEnum(value) {
  return t(`enum.${value}`);
}

function formatDate(value) {
  const locale = currentLang() === "ko" ? "ko-KR" : "en-US";
  return new Date(value).toLocaleString(locale, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function compactLine(value) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.length > 118 ? `${text.slice(0, 115)}...` : text;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function toggleMotion() {
  signalAnimation.enabled = !signalAnimation.enabled;
  document.body.classList.toggle("motion-off", !signalAnimation.enabled);
  state.preferences = state.preferences || {};
  state.preferences.motion = signalAnimation.enabled;
  saveState();
  if (signalAnimation.enabled) animateCanvas();
  showToast(signalAnimation.enabled ? t("toast.motionOn") : t("toast.motionOff"));
}

function setupCanvas() {
  if (state.preferences && state.preferences.motion === false) {
    signalAnimation.enabled = false;
    document.body.classList.add("motion-off");
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  if (signalAnimation.enabled) animateCanvas();
}

function resizeCanvas() {
  const canvas = els.signalCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  buildParticles(rect.width || window.innerWidth, rect.height || 520);
  drawCanvas(ctx, rect.width || window.innerWidth, rect.height || 520, 0);
}

function buildParticles(width, height) {
  const count = width < 700 ? 30 : 52;
  signalAnimation.particles = Array.from({ length: count }, (_, index) => ({
    x: hashString(`x-${index}`) % Math.max(1, Math.floor(width)),
    y: hashString(`y-${index}`) % Math.max(1, Math.floor(height)),
    speed: 0.25 + (hashString(`s-${index}`) % 14) / 50,
    phase: hashString(`p-${index}`) % 360
  }));
}

function animateCanvas(time = 0) {
  const canvas = els.signalCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  drawCanvas(ctx, rect.width || window.innerWidth, rect.height || 520, time);
  if (signalAnimation.enabled) {
    signalAnimation.frame = window.requestAnimationFrame(animateCanvas);
  }
}

function drawCanvas(ctx, width, height, time) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#111512";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(244, 197, 66, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 52) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  signalAnimation.particles.forEach((particle, index) => {
    const offset = signalAnimation.enabled ? Math.sin((time / 900) + particle.phase) * 10 : 0;
    const x = (particle.x + offset + time * 0.006 * particle.speed) % width;
    const y = particle.y + Math.cos((time / 1200) + particle.phase) * 12;
    ctx.fillStyle = index % 5 === 0 ? "rgba(244, 197, 66, 0.9)" : "rgba(8, 127, 111, 0.76)";
    ctx.beginPath();
    ctx.arc(x, y, index % 5 === 0 ? 2.4 : 1.8, 0, Math.PI * 2);
    ctx.fill();

    if (index > 0 && index % 3 === 0) {
      const prev = signalAnimation.particles[index - 1];
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(prev.x, prev.y);
      ctx.stroke();
    }
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.fillRect(0, Math.max(0, height - 92), width, 92);
}
