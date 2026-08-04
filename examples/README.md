# Examples — Capzy Proxies API

Copy-pasteable examples that make a real HTTP request **through** the Capzy
proxy. Three languages, one connection format:

```
http://USERNAME:PASSWORD@proxy.capzy.ai:823
```

Each example fetches `https://ipinfo.io/json` through the proxy and prints the
exit IP, so you can see the traffic leaving from a pool IP instead of yours.

## Setup

1. **Sign up** at [capzy.ai/auth/register](https://capzy.ai/auth/register).
2. **Buy a per-GB plan** and copy your proxy **username** and **password** from
   [capzy.ai/dashboard/proxies](https://capzy.ai/dashboard/proxies). Each pool
   (datacenter / residential / premium residential / mobile) has its own
   credentials — use the pool you want.
3. **Export them** — every example reads `CAPZY_PROXY_USER` and
   `CAPZY_PROXY_PASS` from the environment:
   ```bash
   export CAPZY_PROXY_USER="your_proxy_username"
   export CAPZY_PROXY_PASS="your_proxy_password"
   ```
4. **Optional country** — set `CAPZY_PROXY_COUNTRY` to a 2-letter ISO code
   (e.g. `us`, `de`, `gb`) to route through that country. The examples append
   `__cr.<country>` to the username for you.

## Files

| Language        | File                                     |
|-----------------|------------------------------------------|
| **curl / bash** | [`curl/request.sh`](curl/request.sh)     |
| **Python**      | [`python/request.py`](python/request.py) |
| **Node.js**     | [`nodejs/request.js`](nodejs/request.js) |

## Notes

- **Host / port:** `proxy.capzy.ai:823` for every pool and protocol.
- **HTTP handles HTTPS too** — the `http://` proxy URL tunnels HTTPS targets via
  CONNECT. Enable SOCKS5 in the dashboard if your client needs it.
- **Sticky sessions:** set a rotation interval in the dashboard Targeting tab to
  hold one IP for a window. Rotation on every request is the default.
