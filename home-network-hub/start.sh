#!/usr/bin/env bash
# Start the Home Network Hub (macOS / Linux).
cd "$(dirname "$0")"
exec python3 hub/hub.py "$@"
