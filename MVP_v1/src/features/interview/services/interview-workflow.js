(function registerPersoracleInterviewWorkflow(globalObject) {
  function createPersoracleInterviewWorkflow(deps) {
    function openInterview(personaId) {
      const project = deps.getActiveProject();
      const latestRun = deps.getLatestRun(project);
      const feedback = latestRun && latestRun.feedback.find((item) => item.personaId === personaId);
      const persona = deps.getPersonaById(personaId);
      if (!feedback || !persona) return;
      const displayName = deps.getPersonaDisplayName(persona, project);
      deps.setCurrentInterview({
        projectId: project.id,
        personaId,
        feedbackId: feedback.id,
        messages: [
          { role: "persona", content: deps.t("interview.start", { name: displayName, question: deps.getFeedbackView(feedback, persona, project).unansweredQuestion }) }
        ]
      });
      renderInterview(feedback, persona);
      deps.showDialog(deps.els.interviewDialog);
      deps.els.interviewInput.focus();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("result_interview_opened", {
          projectId: project.id,
          personaId,
          props: {
            feedbackId: feedback.id
          }
        });
        deps.trackEvent("interview_started", {
          projectId: project.id,
          personaId,
          props: {
            messageCount: 1
          }
        });
      }
    }

    function renderInterview(feedback, persona) {
      const project = deps.getActiveProject();
      const interview = deps.getCurrentInterview();
      const rendered = deps.interviewPage.renderInterviewPage(feedback, persona, project, interview.messages);
      deps.els.interviewHeader.innerHTML = rendered.headerHtml;
      deps.els.messageList.innerHTML = rendered.messageListHtml;
      deps.els.messageList.classList.toggle("is-compact", rendered.isCompact);
      deps.els.messageList.scrollTop = deps.els.messageList.scrollHeight;
    }

    async function sendInterviewMessage() {
      const interview = deps.getCurrentInterview();
      if (!interview) return;
      const question = deps.els.interviewInput.value.trim();
      if (!question) return;
      const project = deps.getActiveProject();
      const latestRun = deps.getLatestRun(project);
      const feedback = latestRun.feedback.find((item) => item.personaId === interview.personaId);
      const persona = deps.getPersonaById(interview.personaId);
      interview.messages.push({ role: "user", content: question });
      const displayName = deps.getPersonaDisplayName(persona, project);
      const pendingMessage = { role: "persona", content: deps.t("interview.thinking", { name: displayName }), pending: true };
      interview.messages.push(pendingMessage);
      deps.els.interviewInput.value = "";
      renderInterview(feedback, persona);
      deps.setButtonBusy(deps.els.sendInterview, true);
      deps.els.interviewInput.disabled = true;
      const messages = interview.messages
        .filter((message) => !message.pending)
        .map((message) => ({ role: message.role, content: message.content }));
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("interview_question_sent", {
          projectId: project.id,
          personaId: interview.personaId,
          props: {
            questionLength: question.length,
            messageCount: messages.length
          }
        });
      }
      pendingMessage.content = await deps.interviewService.requestInterviewReply(question, persona, feedback, project, messages);
      delete pendingMessage.pending;
      deps.setButtonBusy(deps.els.sendInterview, false);
      deps.els.interviewInput.disabled = false;
      renderInterview(feedback, persona);
      deps.els.interviewInput.focus();
    }

    async function closeInterviewWithSummary() {
      const interview = deps.getCurrentInterview();
      if (!interview) return;
      const project = deps.getActiveProject();
      const persona = deps.getPersonaById(interview.personaId);
      const latestRun = deps.getLatestRun(project);
      const feedback = latestRun.feedback.find((item) => item.personaId === interview.personaId);
      const messages = interview.messages.map((message) => ({ role: message.role, content: message.content }));
      deps.setButtonBusy(deps.els.closeInterview, true);
      deps.setButtonBusy(deps.els.sendInterview, true);
      deps.els.interviewInput.disabled = true;
      deps.showProgressToast(deps.t("toast.interviewSummarizing"));
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("interview_summary_requested", {
          projectId: project.id,
          personaId: interview.personaId,
          props: {
            messageCount: messages.length
          }
        });
      }
      try {
        const summary = await deps.interviewService.requestInterviewSummary(interview, persona, feedback, project, messages);
        project.interviewSummaries.unshift(summary);
        project.insights.unshift({
          id: `ins-${Date.now()}-interview`,
          kind: "interview",
          projectId: project.id,
          sourceType: "interview",
          personaIds: [persona.id],
          claim: summary.insightClaim || deps.t("insight.interviewClaim", { name: deps.getPersonaDisplayName(persona, project) }),
          evidence: summary.evidence || [summary.summary, summary.strongestRemainingObjection],
          impact: summary.impact || "medium",
          confidence: summary.confidence || feedback.confidence,
          recommendedAction: summary.recommendedAction || summary.recommendedNextEdit,
          status: "new"
        });
        deps.setCurrentInterview(null);
        deps.saveState();
        deps.els.interviewDialog.close();
        deps.setStep("interview");
        if (typeof deps.trackEvent === "function") {
          deps.trackEvent("interview_summary_completed", {
            projectId: project.id,
            personaId: persona.id,
            status: "success",
            props: {
              summaryCount: project.interviewSummaries.length
            }
          });
        }
        deps.showToast(deps.t("toast.interviewSummary"));
      } finally {
        deps.hideProgressToast();
        deps.setButtonBusy(deps.els.closeInterview, false);
        deps.setButtonBusy(deps.els.sendInterview, false);
        deps.els.interviewInput.disabled = false;
      }
    }

    function buildLocalInterviewSummary(interview, persona, feedback, project) {
      return deps.interviewService.buildLocalInterviewSummary(interview, persona, feedback, project);
    }

    function normalizeInterviewSummary(input, interview, persona, feedback, project) {
      return deps.interviewService.normalizeInterviewSummary(input, interview, persona, feedback, project);
    }

    function saveMemo() {
      const content = deps.els.memoInput.value.trim();
      if (!content) return;
      const project = deps.getActiveProject();
      project.memos.unshift({
        id: `memo-${Date.now()}`,
        content,
        createdAt: new Date().toISOString()
      });
      deps.els.memoInput.value = "";
      deps.projectStore.touchProject(project);
      deps.saveState();
      deps.renderInsightsAndMemos();
      if (typeof deps.trackEvent === "function") {
        deps.trackEvent("memo_saved", {
          projectId: project.id,
          props: {
            memoLength: content.length,
            memoCount: project.memos.length
          }
        });
      }
      deps.showToast(deps.t("toast.memoSaved"));
    }

    return {
      openInterview,
      renderInterview,
      sendInterviewMessage,
      closeInterviewWithSummary,
      buildLocalInterviewSummary,
      normalizeInterviewSummary,
      saveMemo
    };
  }

  globalObject.createPersoracleInterviewWorkflow = createPersoracleInterviewWorkflow;
})(window);
