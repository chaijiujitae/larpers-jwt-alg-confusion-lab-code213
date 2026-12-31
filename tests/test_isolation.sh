#!/bin/bash
set -e

echo "Testing db is unreachable from attacker..."
if docker compose exec attacker sh -c "curl -m 3 http://db:5432" 2>/dev/null; then
    echo "FAIL: db is reachable from attacker - segmentation broken"
    exit 1
else
    echo "PASS: db is blocked from attacker"
fi

echo "Testing proxy is reachable from attacker..."
if docker compose exec attacker sh -c "curl -m 3 http://proxy" >/dev/null 2>&1; then
    echo "PASS: proxy is reachable from attacker"
else
    echo "FAIL: proxy is unreachable - entry point broken"
    exit 1
fi

echo "All isolation checks passed."