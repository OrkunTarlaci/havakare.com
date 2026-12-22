#!/bin/sh
# Yayın öncesi çalıştır: dosyaları yeniden üretir ve sürümü yeniler (bkz. tools/build.mjs).
node "$(dirname "$0")/tools/build.mjs"
