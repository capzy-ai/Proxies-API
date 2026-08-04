# FAQ

## Connection

**What host and port do I use?**
`proxy.capzy.ai` on port `823`, for every pool and every protocol. Your username
selects which pool the traffic uses.

**What is the connection format?**
```
http://USERNAME:PASSWORD@proxy.capzy.ai:823
```

**Does the HTTP proxy handle HTTPS targets?**
Yes. The `http://` proxy tunnels HTTPS requests with CONNECT, so a single proxy
URL works for both HTTP and HTTPS sites.

**Do you support SOCKS5?**
Yes. Enable SOCKS5 for your account in the dashboard if your client needs it.
HTTP is enabled by default and covers most use cases.

**Do I need an SDK?**
No. It is a standard proxy. Any tool that accepts a proxy URL works unchanged —
`curl`, `requests`, an https-proxy agent, browser automation, and so on.

## Pools

**What pools are available?**
Datacenter, Residential, Premium Residential, and Mobile.

**How do I choose a pool?**
Each pool has its own username and password in the dashboard. Use that pool's
credentials to route through it. One account can hold plans for multiple pools.

**Which pool should I use?**
Start with Residential for most anti-bot and scraping targets. Use Datacenter
for speed-tolerant, high-volume work; Premium Residential for the hardest
targets; and Mobile for mobile-first sites and apps.

## Targeting

**How do I target a country?**
Append `__cr.<country>` to the username, where `<country>` is a 2-letter ISO
code. For example `USERNAME__cr.gb` routes through the United Kingdom.

**Can I target a state, city, ZIP, or ASN?**
Yes, from the **Targeting** tab in the dashboard. You can also set a default
country for the whole account there.

## Sessions

**Are IPs rotating or sticky?**
Rotating on every request by default. To hold one IP for a session, set a
rotation interval in the dashboard Targeting tab. The window is configured in
minutes; while it is active the session keeps the same IP, then rotates.

**Can I restrict who can use my credentials?**
Yes. Add an allowed-IP list in the dashboard (up to 5 source IPs). When set,
only those IPs may authenticate.

**Can I rotate my password?**
Yes, any time from the dashboard. It issues a fresh password immediately.

## Billing

**How am I billed?**
Per GB of bandwidth used, drawn from your prepaid plan. Plans are valid for
30 days. Larger plans have a lower per-GB rate.

**Can I upgrade or top up?**
Yes. Upgrades are instant and prorated. Downgrades take effect at the next
renewal. Mid-cycle top-ups are priced at the volume-tier rate for your resulting
total GB.

**Where do I see usage?**
The dashboard shows per-day bandwidth and a per-website breakdown priced at your
plan rate.

**Is this the same account as the rest of Capzy?**
Yes. One wallet balance and API key span the Proxies API, Solver API, Cloud
Browser, Fingerprint API, and Web Scraper API.
