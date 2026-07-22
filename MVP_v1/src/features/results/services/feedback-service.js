(function registerPersoracleFeedbackService(globalObject) {
  function createPersoracleFeedbackService(deps) {
    async function requestPersonaValidation(project, selectedPersonas) {
      const input = await deps.requestAi("persona-validation", {
        lang: deps.currentLang(),
        project: deps.getProjectAiPayload(project),
        personas: selectedPersonas.map((persona) => deps.getPersonaAiPayload(persona, project))
      });
      return normalizeValidationFeedback(input, project) ||
        selectedPersonas.map((persona, index) => generateFeedback(persona, project, index));
    }

    function generateFeedback(persona, project, index) {
      const completeness = deps.estimateProjectCompleteness(project);
      const personaBias = deps.hashString(`${persona.id}-${project.id}`) % 19;
      const riskDrag = persona.risk === "low" ? -9 : persona.risk === "medium" ? -2 : 5;
      const priceDrag = project.pricing && persona.price === "high" ? -7 : 0;
      const proofBonus = project.alternative ? 6 : -4;
      const personaDetails = getPersonaDetailsForProject(persona, project);
      const detailBonus = personaDetails ? 6 : 0;
      const score = deps.clamp(43 + Math.round(completeness / 5) + personaBias + riskDrag + priceDrag + proofBonus + detailBonus - index, 18, 94);
      const intent = score >= 78 ? "strong_yes" : score >= 64 ? "weak_yes" : score >= 48 ? "unsure" : score >= 34 ? "weak_no" : "strong_no";
      const summary = deps.getSummaryView(project);
      const fact = summary ? summary.solution : project.solution || deps.t("feedback.defaultFact");
      const audience = summary ? summary.audience : project.audience || deps.t("feedback.defaultAudience");
      const alternative = summary ? summary.alternative : project.alternative || deps.t("feedback.defaultAlternative");
      const instance = deps.getPersonaInstance(project, persona.id);
      const displayName = deps.getPersonaDisplayName(persona, project);
      const personaView = deps.getPersonaLocalizedView(persona);
      return {
        id: `fb-${persona.id}-${Date.now()}-${index}`,
        personaId: persona.id,
        personaInstanceId: instance ? instance.id : "",
        personaDisplayName: displayName,
        personaBaseName: personaView.name,
        personaCanonicalName: persona.name,
        lang: deps.currentLang(),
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
        const persona = deps.getPersonaById(id);
        if (!persona) return null;
        const fallback = generateFeedback(persona, project, index);
        const item = byPersona.get(id);
        if (!item || typeof item !== "object") return fallback;
        const score = deps.clamp(Math.round(Number(item.score) || fallback.score), 0, 100);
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

    function buildVerdict(persona, intent, project = deps.getActiveProject()) {
      return `${deps.getPersonaDisplayName(persona, project)}: ${deps.t(`feedback.verdict.${intent}`)}`;
    }

    function getPersonaDetailsForProject(persona, project) {
      if (!persona || !project || !project.personaPatches) return "";
      return String(project.personaPatches[persona.id] || "").trim();
    }

    function buildAdoptReason(persona, fact, personaDetails) {
      const base = deps.t("feedback.adopt", { goal: deps.getPersonaLocalizedField(persona, "goal"), fact: deps.compactLine(fact) });
      if (!personaDetails) return base;
      return `${base} ${deps.t("feedback.detailAdopt", { detail: deps.compactLine(personaDetails) })}`;
    }

    function buildRejectReason(persona, alternative, personaDetails) {
      const base = deps.t("feedback.reject", { pain: deps.getPersonaLocalizedField(persona, "pain"), alternative: deps.compactLine(alternative) });
      if (!personaDetails) return base;
      return `${base} ${deps.t("feedback.detailReject", { detail: deps.compactLine(personaDetails) })}`;
    }

    function buildQuestion(persona, audience, personaDetails = "") {
      if (personaDetails) return deps.t("feedback.questionDetail", { detail: deps.compactLine(personaDetails) });
      if (persona.risk === "low") return deps.t("feedback.questionRisk", { audience });
      if (persona.price === "high") return deps.t("feedback.questionPrice");
      if (persona.adoption === "early") return deps.t("feedback.questionEarly");
      return deps.t("feedback.questionDefault");
    }

    function buildImprovement(persona, personaDetails = "") {
      if (personaDetails) return deps.t("feedback.improveDetail", { detail: deps.compactLine(personaDetails) });
      if ((persona.tags || []).includes("privacy")) return deps.t("feedback.improvePrivacy");
      if ((persona.tags || []).includes("conversion")) return deps.t("feedback.improveConversion");
      if ((persona.tags || []).includes("developer")) return deps.t("feedback.improveDeveloper");
      if ((persona.tags || []).includes("local")) return deps.t("feedback.improveLocal");
      if ((persona.tags || []).includes("accessibility")) return deps.t("feedback.improveAccessibility");
      return deps.t("feedback.improveDefault");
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
      const summary = deps.getSummaryView(project);
      const fact = summary ? summary.solution : feedback.citedFact || project.solution || deps.t("feedback.defaultFact");
      const audience = summary ? summary.audience : project.audience || deps.t("feedback.defaultAudience");
      const alternative = summary ? summary.alternative : feedback.competitorComparison || project.alternative || deps.t("feedback.defaultAlternative");
      const personaDetails = getPersonaDetailsForProject(persona, project);
      return {
        verdict: buildVerdict(persona, feedback.intent, project),
        adoptReason: buildAdoptReason(persona, fact, personaDetails),
        rejectReason: buildRejectReason(persona, alternative, personaDetails),
        unansweredQuestion: buildQuestion(persona, audience, personaDetails),
        improvement: buildImprovement(persona, personaDetails)
      };
    }

    return {
      requestPersonaValidation,
      generateFeedback,
      normalizeValidationFeedback,
      normalizeEnum,
      intentFromScore,
      buildVerdict,
      getPersonaDetailsForProject,
      buildAdoptReason,
      buildRejectReason,
      buildQuestion,
      buildImprovement,
      getFeedbackView
    };
  }

  globalObject.createPersoracleFeedbackService = createPersoracleFeedbackService;
})(window);
