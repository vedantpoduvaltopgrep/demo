const axios = require("axios");

const geminiClient = axios.create({
  baseURL: "https://generativelanguage.googleapis.com",
  headers: {
    "Content-Type": "application/json"
  }
});

module.exports = geminiClient;