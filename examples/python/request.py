#!/usr/bin/env python3
"""Make an HTTP request THROUGH the Capzy proxy with `requests`.

Setup:
    pip install requests
    export CAPZY_PROXY_USER="your_proxy_username"
    export CAPZY_PROXY_PASS="your_proxy_password"
    # optional: route through a specific country (2-letter ISO code)
    export CAPZY_PROXY_COUNTRY="us"

Run:
    python examples/python/request.py
"""
import os
import sys

import requests

HOST = "proxy.capzy.ai"
PORT = 823


def build_proxy_url() -> str:
    user = os.environ.get("CAPZY_PROXY_USER")
    password = os.environ.get("CAPZY_PROXY_PASS")
    if not user or not password:
        sys.exit("Set CAPZY_PROXY_USER and CAPZY_PROXY_PASS from your dashboard.")

    # Country targeting: append __cr.<country> to the username.
    country = os.environ.get("CAPZY_PROXY_COUNTRY", "").strip().lower()
    if country:
        user = f"{user}__cr.{country}"

    return f"http://{user}:{password}@{HOST}:{PORT}"


def main() -> None:
    proxy_url = build_proxy_url()

    # The same http:// proxy handles HTTPS targets too (via CONNECT tunneling).
    proxies = {"http": proxy_url, "https": proxy_url}

    print("Requesting https://ipinfo.io/json through the Capzy proxy...")
    resp = requests.get("https://ipinfo.io/json", proxies=proxies, timeout=30)
    resp.raise_for_status()

    data = resp.json()
    print(f"Exit IP:  {data.get('ip')}")
    print(f"Location: {data.get('city')}, {data.get('country')}")


if __name__ == "__main__":
    main()
