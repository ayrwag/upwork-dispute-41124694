#!/bin/bash

# Local Prettier formatting script
# Usage: ./format.sh [check|write]

case "$1" in
  "check")
    echo "Checking formatting..."
    prettier --check .
    ;;
  "write")
    echo "Formatting files..."
    prettier --write .
    ;;
  *)
    echo "Usage: ./format.sh [check|write]"
    echo "  check - Check formatting without changing files"
    echo "  write - Format all files"
    exit 1
    ;;
esac 