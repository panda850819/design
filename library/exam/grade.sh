#!/bin/bash
# grade.sh <name>...: grade candidates in ego and print one RESULT line each
cd "$(dirname "$0")" || exit 1
names=$(python3 -c 'import json,sys; print(json.dumps(sys.argv[1:]))' "$@")
{ echo "const GRADE = $names;"; cat grade.mjs; } | ego-browser nodejs 2>&1
