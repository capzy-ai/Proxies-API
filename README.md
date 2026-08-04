<div align="center">

<img src="https://capzy.ai/Proxy-Hero.jpg" alt="Capzy Proxies API" width="100%" />

<h1>Proxies API</h1>

**Global proxy egress in one line. Datacenter, residential, and mobile IPs, billed per GB.**

[![Pricing](https://img.shields.io/badge/pricing-per--GB-%23ff5d2a)](https://capzy.ai/proxies)
[![Pool types](https://img.shields.io/badge/pool%20types-4-%2322c55e)](https://capzy.ai/proxies)
[![Uptime](https://img.shields.io/badge/uptime-99.9%25-%2322c55e)](https://capzy.ai/status)
[![License: MIT](https://img.shields.io/badge/license-MIT-%23ff5d2a)](LICENSE)

[Marketing](https://capzy.ai/proxies) ·
[Register](https://capzy.ai/auth/register) ·
[Dashboard](https://capzy.ai/dashboard/proxies) ·
[Docs](https://capzy.ai/docs)

</div>

---

## What is the Proxies API

The Capzy Proxies API is a single global proxy endpoint that routes your HTTP,
HTTPS, and SOCKS5 traffic through fresh IPs. You buy bandwidth in per-GB plans
and point any client at one host and port with a username and password. There
is no SDK to install and nothing to run. Set the proxy on the tool you already
use — `curl`, `requests`, an https-proxy agent, a browser automation stack —
and every request exits from a different IP in the pool you chose.

Credentials come from your [dashboard](https://capzy.ai/dashboard/proxies). The
connection format is always the same:

```
http://USERNAME:PASSWORD@proxy.capzy.ai:823
```

## Pool types

Four pools, one account. Each pool is billed per GB at its own rate. Pick the
pool per job by using that pool's credentials.

| Pool | When to use |
|------|-------------|
| **Datacenter** | Fast, cheap IPs from data centers. Best for speed-tolerant targets and high volume. |
| **Residential** | Real household IPs worldwide. The default for most scraping and anti-bot targets. |
| **Premium Residential** | A cleaner, higher-trust residential pool for the toughest targets. |
| **Mobile** | Carrier 4G/5G mobile IPs. Highest trust for mobile-first sites and apps. |

## Why Capzy

- **Simple per-GB pricing.** You pay for bandwidth used, not per IP or per port. Larger plans get a lower per-GB rate.
- **One endpoint, four pools.** Datacenter, residential, premium residential, and mobile all share one host and one account.
- **Geo targeting built in.** Target a country straight from the username, or set country, state, city, ZIP, and ASN in the dashboard.
- **Rotating or sticky.** Rotate on every request by default, or hold the same IP for a fixed window for flows that need a stable session.
- **One wallet across every product.** The same API key and balance power the Solver API, Cloud Browser, Fingerprint API, and Web Scraper API.

## Quickstart

```bash
# 1. Sign up and open the Proxies dashboard
open https://capzy.ai/auth/register

# 2. Buy a per-GB plan and copy your proxy USERNAME + PASSWORD
#    https://capzy.ai/dashboard/proxies

# 3. Route any request through the proxy
curl -x http://USERNAME:PASSWORD@proxy.capzy.ai:823 https://ipinfo.io/json
```

The response shows a pool IP, not yours. That is the whole product. The rest of
this repo is that same call in Python and Node.js, plus how to target a country
and hold a session.

Minimal Python:

```python
import requests

proxies = {
    "http":  "http://USERNAME:PASSWORD@proxy.capzy.ai:823",
    "https": "http://USERNAME:PASSWORD@proxy.capzy.ai:823",
}

r = requests.get("https://ipinfo.io/json", proxies=proxies, timeout=30)
print(r.json())   # a pool IP, not yours
```

## Pick your language

| Language        | Example                                                       |
|-----------------|---------------------------------------------------------------|
| **curl / bash** | [`examples/curl/request.sh`](examples/curl/request.sh)        |
| **Python**      | [`examples/python/request.py`](examples/python/request.py)    |
| **Node.js**     | [`examples/nodejs/request.js`](examples/nodejs/request.js)    |

See [`examples/README.md`](examples/README.md) for setup details.

## Connection reference

| Field | Value | Notes |
|-------|-------|-------|
| **Host** | `proxy.capzy.ai` | Single global endpoint for every pool. |
| **Port** | `823` | Same port for all pools and protocols. |
| **Username** | from your dashboard | Selects your account and its pool. Append targeting suffixes here. |
| **Password** | from your dashboard | Rotate it any time from the dashboard. |
| **Protocols** | `http`, `socks5` | HTTP handles HTTP and HTTPS traffic. Enable SOCKS5 in the dashboard if you need it. |

Full connection string:

```
http://USERNAME:PASSWORD@proxy.capzy.ai:823
```

### Country targeting

Target a country by appending `__cr.<country>` (a 2-letter ISO code) to the
username. No code change beyond the username:

```
# US exit IPs
http://USERNAME__cr.us:PASSWORD@proxy.capzy.ai:823

# German exit IPs
http://USERNAME__cr.de:PASSWORD@proxy.capzy.ai:823
```

For finer targeting (state, city, ZIP, ASN) and a default country for the whole
account, use the **Targeting** tab in your
[dashboard](https://capzy.ai/dashboard/proxies).

### Rotating vs sticky sessions

By default the pool rotates the exit IP on every request. To hold the same IP
for a stable session (login flows, multi-step carts), set a **rotation
interval** in the dashboard Targeting tab. The hold window is configured in
minutes; while it is active, requests on that account keep the same IP until the
window elapses, then rotate to a fresh one.

### Allowed IPs

You can lock proxy access to a list of source IPs from the dashboard (up to 5).
When set, only those IPs may authenticate, which is handy for pinning access to
your servers.

## Pricing

Plans are prepaid, per-GB, and valid for 30 days. Each pool has its own per-GB
rate, and larger plans lower the per-GB price.

| Pool | Billing | Notes |
|------|---------|-------|
| **Datacenter** | Per GB | Lowest cost per GB. |
| **Residential** | Per GB | The default balance of trust and price. |
| **Premium Residential** | Per GB | Higher-trust pool for hard targets. |
| **Mobile** | Per GB | Highest-trust mobile IPs. |

- Buy, upgrade, downgrade, and top up entirely from your wallet balance.
- Upgrades are instant and prorated. Downgrades take effect at renewal.
- Top-ups mid-cycle are priced at the volume-tier rate for your resulting total GB.

Live pricing per pool is on the [Proxies page](https://capzy.ai/proxies) and in
your [dashboard](https://capzy.ai/dashboard/proxies).

## Features

- One global endpoint (`proxy.capzy.ai:823`) for all four pools.
- HTTP, HTTPS, and SOCKS5 support.
- Country targeting from the username, plus state / city / ZIP / ASN in the dashboard.
- Rotating by default, with configurable sticky-session hold windows.
- Per-website usage breakdown and per-day bandwidth stats in the dashboard.
- Rotatable credentials and an allowed-IP list for access control.
- Solo and team (organization) accounts share one wallet with the rest of the platform.

## FAQ

**What host and port do I use?** `proxy.capzy.ai` on port `823`, for every pool
and protocol. Your username selects the pool.

**How do I pick a pool?** Each pool has its own credentials in the dashboard.
Use that pool's username and password to route through it.

**HTTP or SOCKS5?** The HTTP proxy handles both HTTP and HTTPS targets. Enable
SOCKS5 in the dashboard if your client needs it.

**How do I target a country?** Append `__cr.<cc>` to the username, for example
`USERNAME__cr.gb` for the United Kingdom. Finer targeting lives in the dashboard.

**How do I keep the same IP across requests?** Set a rotation interval in the
dashboard Targeting tab. Within that window your session holds one IP, then it
rotates.

**How am I billed?** Per GB of bandwidth used, drawn from your prepaid plan.
Larger plans have a lower per-GB rate.

**Do I need an SDK?** No. It is a standard proxy. Any client that accepts a
proxy URL works unchanged.

## Keywords

`proxy api`, `residential proxies`, `datacenter proxies`, `mobile proxies`, `rotating proxies`, `sticky session proxy`, `proxy for scraping`, `per-gb proxies`, `http proxy api`, `socks5 proxy`

## The Capzy platform

Capzy is web access infrastructure for modern automation:

| Product | What it does |
|---------|--------------|
| **[Solver API](https://capzy.ai/solvers)** | Solve 25+ captcha types through one HTTP API. |
| **[Cloud Browser](https://capzy.ai/browser)** | Real remote Chrome over CDP / WebSocket, billed per GB. |
| **[Fingerprint API](https://capzy.ai/fingerprints)** | Coherent, authentic browser fingerprints on demand. |
| **[Proxies API](https://capzy.ai/proxies)** | Global proxy egress with simple per-GB pricing. |
| **[Web Scraper API](https://capzy.ai/web-scraper)** | Fetch, render, bypass anti-bot, and extract in one call. |

One API key and one wallet balance across every product.

## License

[MIT](LICENSE).

---

<div align="center">

**[Get started free →](https://capzy.ai/auth/register)**

Built by [Capzy](https://capzy.ai). Issues + PRs welcome.

</div>
