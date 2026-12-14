# Design: Atualizar site, vitrine interativa e documentação para v0.8.0

## Arquitetura de atualização

```
../db_modeling (v0.8.0, após ./scripts/sync-build.sh)
   │
   ├── assets/product-guide.json ──────┐
   ├── packages/canvas-web/dist/       │  node scripts/sync-docs.mjs
   └── packages/canvas-web/src/wasm/ ──┼──► src/vendor/canvas-web/
                                       ├──► src/content/docs/product-guide.json
                                       ├──► src/content/docs/gerado/
                                       └──► src/content/docs/{manifest,search-index}.json
```

## Organização das páginas de documentação

1. **Novos guias (pt-BR e en com paridade 1:1)**:
   - `guias/migracoes-e-drift.mdx` — baseado em `../db_modeling/docs/migracao-e-drift(.en).md`.
   - `guias/colaboracao-ao-vivo.mdx` — baseado em `../db_modeling/docs/acesso-remoto-salas.md`.
   - `guias/agentes-ia-acp.mdx` — baseado em `../db_modeling/docs/acp-agents.md`.
2. **Páginas existentes revisadas (pt-BR e en)**:
   - `guias/editar-canvas-e-codigo.mdx`: copiar/recortar/colar/duplicar/selecionar tudo, menu do botão direito, ordem das colunas.
   - `guias/organizar-diagrama.mdx`: mover com setas (e `Alt+seta` no VS Code), 8 ações de alinhar/distribuir, 3 níveis de detalhe do cartão (`C`).
   - `guias/comparar-versoes.mdx` e `guias/conectar-banco.mdx`: links cruzados para migrações/drift.
   - `referencia/dbml-*.mdx`: `TablePartial`, propriedades customizadas, `Records`, linhagem (`dep`), removendo esses itens de `dbml-nao-suportado.mdx`.
   - `referencia/sidecar-layout.mdx`: documentar `"detail"` (`"keys" | "header"`) e `"show_lineage"`.
   - `referencia/atalhos.mdx`, `referencia/cli.mdx`, `referencia/vscode.mdx`, `ajuda/novidades.mdx`, `ajuda/atualizacoes.mdx`.

## Atualização da landing page

- Preservar integralmente a linguagem visual de `DESIGN.md` (Architectural Telemetry Ledger, grid hairlines, paleta oficial de 8 cores).
- Em `Capabilities.tsx` e `AppShowcase.tsx`, destacar os pilares atuais da `v0.8.0`:
  - Edição visual completa no canvas (copiar/colar, alinhar, recolher colunas) sem sujar o `.dbml`.
  - Comparação com git HEAD e banco ao vivo + geração de migrações SQL (up/down) em 5 dialetos.
  - Colaboração em tempo real (Relay e P2P WebRTC) entre Desktop, Web e VS Code.
  - Agentes de IA via ACP e paridade DBML 2025–2026 (`TablePartial`, `Records`, linhagem).
- Atualizar `src/content/docs/exemplos/` e o showcase para usar o bundle `src/vendor/canvas-web/` sincronizado da `v0.8.0`.

## Verificação

- `node scripts/sync-docs.mjs` conclui sem erros e atualiza `manifest.json` e `search-index.json`.
- `npm test` (Vitest em `src/docs/__tests__/`) passa sem falhas (incluindo links internos, navegação pt-BR/en e atalhos).
- `npm run build` gera `dist/` sem erros de TypeScript ou Vite.
- Conferência visual no navegador (claro/escuro, pt-BR/en, desktop/mobile) na landing page, vitrine interativa e novas páginas de `/docs`.
