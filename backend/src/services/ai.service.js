const axios = require("axios");

const env = require("../config/env");

async function postToAiService(path, payload, fallback) {
  try {
    const response = await axios.post(`${env.aiServiceUrl}${path}`, payload, {
      timeout: 15000,
    });
    return response.data;
  } catch (_error) {
    if (typeof fallback === "function") {
      return fallback();
    }

    return fallback;
  }
}

module.exports = { postToAiService };
