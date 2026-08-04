# Getting started

The Capzy Proxies API is a standard proxy endpoint. There is nothing to install
and no SDK. You point your existing client at one host and port with a username
and password, and your traffic exits from a pool IP.

## 1. Create an account

Sign up at [capzy.ai/auth/register](https://capzy.ai/auth/register). Your account
carries one wallet balance that is shared across every Capzy product.

## 2. Buy a per-GB plan

Open [capzy.ai/dashboard/proxies](https://capzy.ai/dashboard/proxies) and buy a
plan for the pool you want. Plans are prepaid, per-GB, and valid for 30 days.

The four pools:

| Pool | When to use |
|------|-------------|
| **Datacenter** | Fast, cheap IPs. Best for speed-tolerant targets and high volume. |
| **Residential** | Real household IPs worldwide. The default for most targets. |
| **Premium Residential** | Higher-trust residential pool for the toughest targets. |
| **Mobile** | Carrier 4G/5G mobile IPs. Highest trust for mobile-first sites. |

Each pool has its own credentials. Buying a plan for a pool provisions the
username and password you use for it.

## 3. Get your credentials

In the dashboard, the **Connect** tab shows your proxy details:

| Field | Value |
|-------|-------|
| Host | `proxy.capzy.ai` |
| Port | `823` |
| Username | your per-pool username |
| Password | your per-pool password |

Full connection string:

```
http://USERNAME:PASSWORD@proxy.capzy.ai:823
```

## 4. Route a request

### curl

```bash
curl -x http://USERNAME:PASSWORD@proxy.capzy.ai:823 https://ipinfo.io/json
```

### Python (requests)

```python
import requests

proxies = {
    "http":  "http://USERNAME:PASSWORD@proxy.capzy.ai:823",
    "https": "http://USERNAME:PASSWORD@proxy.capzy.ai:823",
}
print(requests.get("https://ipinfo.io/json", proxies=proxies, timeout=30).json())
```

### Node.js (https-proxy-agent)

```js
const https = require("https");
const { HttpsProxyAgent } = require("https-proxy-agent");

const agent = new HttpsProxyAgent("http://USERNAME:PASSWORD@proxy.capzy.ai:823");
https.get("https://ipinfo.io/json", { agent }, (res) => {
  let body = "";
  res.on("data", (c) => (body += c));
  res.on("end", () => console.log(JSON.parse(body)));
});
```

Runnable versions of all three live in [`examples/`](../examples/).

## 5. Target a country

Append `__cr.<country>` (a 2-letter ISO code) to the username:

```
# United States
http://USERNAME__cr.us:PASSWORD@proxy.capzy.ai:823

# Germany
http://USERNAME__cr.de:PASSWORD@proxy.capzy.ai:823
```

For a default country plus finer targeting (state, city, ZIP, ASN), use the
**Targeting** tab in the dashboard.

## 6. Rotating vs sticky

Every request rotates to a new exit IP by default. To hold one IP for a stable
session, set a **rotation interval** in the dashboard Targeting tab. While the
window is active your session keeps the same IP, then rotates when it elapses.

## Where the money goes

- Bandwidth is billed per GB from your prepaid plan.
- Upgrades are instant and prorated; downgrades apply at renewal.
- Top-ups mid-cycle are billed at the volume-tier rate for your resulting total GB.
- The dashboard shows per-day bandwidth and a per-website breakdown of usage.
