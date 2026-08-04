#!/usr/bin/env node
/**
 * Make an HTTPS request THROUGH the Capzy proxy in Node.js.
 *
 * Uses `https-proxy-agent` to tunnel the request through the proxy.
 *
 * Setup:
 *   npm install https-proxy-agent
 *   export CAPZY_PROXY_USER="your_proxy_username"
 *   export CAPZY_PROXY_PASS="your_proxy_password"
 *   # optional: route through a specific country (2-letter ISO code)
 *   export CAPZY_PROXY_COUNTRY="us"
 *
 * Run:
 *   node examples/nodejs/request.js
 */
const https = require("https");
const { HttpsProxyAgent } = require("https-proxy-agent");

const HOST = "proxy.capzy.ai";
const PORT = 823;

function buildProxyUrl() {
  let user = process.env.CAPZY_PROXY_USER;
  const pass = process.env.CAPZY_PROXY_PASS;
  if (!user || !pass) {
    console.error("Set CAPZY_PROXY_USER and CAPZY_PROXY_PASS from your dashboard.");
    process.exit(1);
  }

  // Country targeting: append __cr.<country> to the username.
  const country = (process.env.CAPZY_PROXY_COUNTRY || "").trim().toLowerCase();
  if (country) {
    user = `${user}__cr.${country}`;
  }

  return `http://${user}:${pass}@${HOST}:${PORT}`;
}

function main() {
  const agent = new HttpsProxyAgent(buildProxyUrl());

  console.log("Requesting https://ipinfo.io/json through the Capzy proxy...");
  https
    .get("https://ipinfo.io/json", { agent }, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        const data = JSON.parse(body);
        console.log(`Exit IP:  ${data.ip}`);
        console.log(`Location: ${data.city}, ${data.country}`);
      });
    })
    .on("error", (err) => {
      console.error("Request failed:", err.message);
      process.exit(1);
    });
}

main();
