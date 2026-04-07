# RSVPTO.IT — Bun + Vite frontend
# Usage: make <target>   (override bun: `make BUN=/path/to/bun dev`)

.DEFAULT_GOAL := help

BUN ?= bun

.PHONY: help install dev build lint preview clean download-stitch

help:
	@echo "RSVPTO.IT — common targets"
	@echo "  make install          Install dependencies (bun install)"
	@echo "  make dev              Start Vite dev server"
	@echo "  make build            Typecheck + production build to dist/"
	@echo "  make lint             Run ESLint"
	@echo "  make preview          Preview production build (run build first)"
	@echo "  make download-stitch  curl marketing screen HTML+PNG (manifest.json)"
	@echo "  make clean            Remove dist/ and node_modules/"

install:
	$(BUN) install

dev:
	$(BUN) run dev

build:
	$(BUN) run build

lint:
	$(BUN) run lint

preview:
	$(BUN) run preview

download-stitch:
	$(BUN) run download-stitch

clean:
	rm -rf dist node_modules
