function createProjectSyncRequestDto({ narrative, lang }) {
  return {
    narrative,
    lang
  };
}

function createProjectSummaryRequestDto({ project, lang }) {
  return {
    project,
    lang
  };
}

function createPersonaRecommendationRequestDto({ project, personas, count, lang }) {
  return {
    project,
    personas,
    count,
    lang
  };
}

function createPersonaValidationRequestDto({ project, personas, lang }) {
  return {
    project,
    personas,
    lang
  };
}

function createPersonaInterviewRequestDto({ project, persona, feedback, messages, lang }) {
  return {
    project,
    persona,
    feedback,
    messages,
    lang
  };
}

function createInterviewSummaryRequestDto({ project, persona, feedback, messages, lang }) {
  return {
    project,
    persona,
    feedback,
    messages,
    lang
  };
}

module.exports = {
  createProjectSyncRequestDto,
  createProjectSummaryRequestDto,
  createPersonaRecommendationRequestDto,
  createPersonaValidationRequestDto,
  createPersonaInterviewRequestDto,
  createInterviewSummaryRequestDto
};
