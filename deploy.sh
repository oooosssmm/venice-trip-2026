#!/bin/bash
cd ~/Projects/venice-trip-2026
vercel login &
sleep 5
# Wait for login to complete, then deploy
wait
vercel --prod --yes