function createHealthController({ config, aiProvider, sendJson }) {
  return {
    show(_req, res) {
      return sendJson(res, 200, { ok: true, model: config.model, hasKey: aiProvider.hasKey() });
    }
  };
}

module.exports = {
  createHealthController
};
