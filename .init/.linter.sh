#!/bin/bash
cd /home/kavia/workspace/code-generation/web-windows-11-interface-179082-179091/windows_11_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

