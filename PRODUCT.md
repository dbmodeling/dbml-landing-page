# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Backend engineers, database architects, and full-stack developers who model, review, and version relational database schemas using DBML (Database Markup Language) across desktop, terminal/browser, and VS Code workflows.

## Product Purpose

DB Modeling (`github.com/dbmodeling/dbml`, `v0.8.0`, Apache-2.0) is a visual relational database modeling workbench powered by strict DBML and a shared Rust 2024 core. It delivers a unified experience across a **Native Desktop App (`crates/app` via GPUI)**, an **Interactive Web CLI (`crates/cli` via Axum + WebSockets, bundled with Desktop installers)**, and a **VS Code Extension (`vscode-extension`, native SVG + Activity Bar views + Secondary Side Bar Properties)**, compiled to both native machine code and WebAssembly (`crates/dbml-wasm`).

## Positioning

1. **Strict DBML as the Single Source of Truth (DBML 2025–2026 Parity)**: `.dbml` files remain 100% pure and compatible with `dbdiagram.io`, supporting `TablePartial` (`~partial`), custom properties (`[k: v]` and `Metadata`), `Records` (`[example]`), `Dep` data lineage, and block comments (`/* ... */`). Visual positions, card detail levels (`"detail"`), and lineage toggle (`"show_lineage"`) live in a deterministic, sorted-key sidecar (`<file>.dbml.layout.json`) built for clean Git diffs.
2. **Lossless Bidirectional Editing**: Every visual canvas operation (`AddTable`, `AddColumn`, `AddRef`, `GroupTables`, `SetTableColor`, `RenameColumn`, `SetColumnFlag`) is processed by `crates/dbml-edit` over a lossless Rowan Concrete Syntax Tree (`crates/dbml-syntax`), emitting minimal `TextPatch` byte-range replacements that preserve 100% of comments and formatting.
3. **1:1 Multi-Target Architecture**: One Rust core (`schema`, `dbml-syntax`, `dbml-analysis`, `dbml-edit`, `layout`) drives both the native `gpui-kit` desktop app and the `dbml-wasm` + `@dbmodeling/canvas-web` engine shared by the CLI server and VS Code extension.

## Operating Context

Developers run the native desktop app (`cargo run -p app --release -- schema.dbml` or native `.deb`, `.rpm`, `.dmg`, `.exe`/`.msi` installers), launch the local live-reload WebSocket server from the terminal (`dbml schema.dbml --port 3000 --theme dark`), or open `*.dbml` files directly inside VS Code via the `dbmodeling.editor` Custom Editor.

## Capabilities and Constraints

- **Full Canvas Editing Parity (`v0.8.0`)**: Copy/cut/paste pure DBML with cascading placement, duplicate, select all, right-click & `Shift+F10` context menu, column reordering in the inspector, arrow-key nudging (`Alt+Arrow` in VS Code), 8 align/distribute actions, and 3 card detail levels (`C` — all columns, keys only, header only) persisted in sidecar `"detail"`.
- **SQL Migrations (up/down) & Live Database Drift (`v0.8.0`)**: Compare models against `git HEAD` or a live database (PostgreSQL, MySQL, SQL Server, SQLite) in read-only mode, pull differences into DBML with minimal patches, or generate SQL `ALTER` up/down scripts across 5 dialects with destructive-change warnings (`dbml diff --format sql --against`).
- **End-to-End Encrypted Live Rooms & P2P WebRTC (`v0.6.0`–`v0.7.1`)**: Real-time collaboration across Desktop, Web, and VS Code with Editor/Viewer links, Follow mode, AES-256-GCM E2EE (`#k=` fragment), `dbml relay`, P2P with automatic relay fallback, and serverless direct P2P rooms with QR codes and automatic reconnect (up to 3 retries).
- **AI Agents via ACP (`v0.8.0`)**: Integrated Agent Client Protocol (ACP v1) panel in Desktop and Web with installed-agent discovery, search, refresh, model selector, workspace containment, sidecar protection, and inline permission approval.
- **Deterministic Sugiyama Layout & High-Resolution Export**: Hierarchical layered layout (`layout::layered`), `TableGroup` cluster packing, obstacle-avoiding orthogonal routing (`layout::route`), and export to **SQL DDL (5 dialects)**, **PNG (2x)**, **SVG**, **Mermaid**, and static **HTML/Markdown** docs.

## Brand Commitments

- **Visual Reference**: Rebranded in the **Architectural Telemetry Ledger** aesthetic inspired by `pg-regression-radar` — warm technical paper ground (`#fafafa`) with dark mode parity (`#0c0c0e`), exposed `1px` structural grid hairlines (`#e3e3e7` / `#242429`), mixed-weight display headlines (`font-light` muted slate paired with `font-bold` carbon ink), ASCII character-matrix hero texture, and Signal Crimson (`#b91c1c` / `#df2020`) surgical highlights.
- **Official Table Color Palette**: Preserves the 8 canonical table/group colors from `crates/dbml-wasm` (`#3b82f6` Blue, `#06b6d4` Cyan, `#22c55e` Green, `#84cc16` Lime, `#f59e0b` Amber, `#f97316` Orange, `#ec4899` Pink, `#8b5cf6` Violet) inside the interactive canvas showcase.

## Evidence on Hand

- Real workspace crates in `dbmodeling/dbml`: `crates/schema`, `crates/dbml-syntax` (`logos` 0.16.1 + `rowan` 0.18.0-alpha.2), `crates/dbml-analysis`, `crates/dbml-edit`, `crates/layout`, `crates/app` (`gpui-kit` 0.8.0), `crates/dbml-wasm`, `crates/cli` (`axum` 0.8 + `notify` 8), `packages/canvas-web`, and `vscode-extension`.
- Official e-commerce schema (`crates/app/assets/sample.dbml`) with `users` (`[headercolor: #8b5cf6]`), `products`, `orders`, `order_items`, `reviews`, `TableGroup sales [color: #3b82f6]`, and `TableGroup catalog [color: #22c55e]`.
- Real `TextPatch` and `SceneGeometry` serialization structures from `crates/dbml-wasm/src/types.rs`.

## Product Principles

1. **Pure DBML, Clean Git Diffs**: Never pollute `.dbml` files with layout comments; keep layout state in deterministic `<file>.dbml.layout.json` sidecars and emit minimal byte-range patches.
2. **One Rust Core, Every Environment**: Whether in the native GPUI window, local CLI browser tab, or VS Code tab, the exact same Rust parser, analyzer, layout engine, and patcher run underneath.
3. **Proof in the First Viewport**: Expose the real `TextPatch` payload, `sample.dbml` source, and interactive 1:1 workbench immediately.
