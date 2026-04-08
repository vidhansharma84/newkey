#!/bin/bash
cd /home/vidhan/newkey-e-commerce
export NODE_OPTIONS="--max-old-space-size=512"
export DATABASE_URL="mysql://root:root@localhost:3306/newkey"
export SESSION_SECRET="change-this-to-a-random-64-char-string-in-production-please"
exec npm run dev
