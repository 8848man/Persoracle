(function registerPersoraclePersonaState(globalObject) {
  function createPersoraclePersonaState(deps) {
    function ensurePersonaInstances(project, personaIds) {
      if (!project) return false;
      if (!project.personaInstances || typeof project.personaInstances !== "object") project.personaInstances = {};
      let changed = false;
      const ids = [...new Set((personaIds || []).map((id) => String(id || "").trim()).filter(Boolean))];
      ids.forEach((id, index) => {
        const persona = deps.getPersonaById(id, project);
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
      const lang = deps.currentLang();
      const isCustom = persona.identityLocked === false;
      return {
        id: `PI-${persona.id}-${deps.hashString(seed).toString(36).slice(0, 5).toUpperCase()}`,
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

    function getPersonaDisplayName(persona, project) {
      if (!persona) return "";
      const instance = getPersonaInstance(project, persona.id);
      return String(instance && instance.displayName || persona.name || persona.id).trim();
    }

    function getPersonaLocalizedField(persona, field, lang = deps.currentLang()) {
      if (!persona) return "";
      if (persona.identityLocked === false) return String(persona[field] || "").trim();
      const localized = deps.personaTranslations[lang] && deps.personaTranslations[lang][persona.id];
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
      if (deps.currentLang() !== "ko") return value;
      if (value.toLowerCase() === "teens") return "10대";
      const match = value.match(/^(\d+)s$/i);
      return match ? `${match[1]}대` : value;
    }

    function formatPersonaGender(gender) {
      const value = String(gender || "").trim();
      if (deps.currentLang() !== "ko") return value;
      const normalized = value.toLowerCase();
      if (normalized === "woman") return "여성 표현";
      if (normalized === "man") return "남성 표현";
      if (normalized === "nonbinary") return "논바이너리";
      return value;
    }

    function generatePersonaDisplayName(persona, seed, lang) {
      const pools = deps.personaInstanceNamePools[lang] || deps.personaInstanceNamePools.en;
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
      return items[deps.hashString(seed) % items.length];
    }

    return {
      ensurePersonaInstances,
      getPersonaInstance,
      getPersonaDisplayName,
      getPersonaLocalizedField,
      getPersonaLocalizedView
    };
  }

  globalObject.createPersoraclePersonaState = createPersoraclePersonaState;
})(window);
