#!/usr/bin/env bash
set -e

echo "========================================================"
echo "       CodeArena - Automatic Setup (Mac / Linux)"
echo "========================================================"
echo ""

echo "[1/3] Installing frontend dependencies..."
npm install

echo ""
echo "[2/3] Installing backend dependencies..."
cd server
npm install

echo ""
echo "[3/3] Initializing SQLite database and seeding challenges..."
npm run seed
cd ..

echo ""
echo "========================================================"
echo "  Setup Complete! Start with: ./run.sh or npm start"
echo "========================================================"

