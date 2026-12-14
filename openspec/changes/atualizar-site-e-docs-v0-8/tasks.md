# Tarefas: `atualizar-site-e-docs-v0-8`

## 1. Sincronização com `../db_modeling` (pré-requisito: release `0.8.0` compilado lá)
- [x] 1.1 Executar `node scripts/sync-docs.mjs` para atualizar `src/content/docs/product-guide.json` e tabelas geradas (`src/content/docs/gerado/{acoes,cli,vscode}.json`) a partir de `../db_modeling` (`0.8.0`). *(Nota: `src/vendor/canvas-web/readonly.js` e `dbml_wasm_bg.wasm` existentes foram mantidos porque `../db_modeling/packages/canvas-web` não possui o alvo `build:readonly` na branch `develop`.)*
- [x] 1.2 Verificar que o `AppShowcase` e os blocos interativos de `/docs` carregam o `readonly.js` e `dbml_wasm_bg.wasm` sem erros de build ou testes (`editorUrl.test.ts`).

## 2. Novos guias bilíngues (`src/content/docs/{pt-BR,en}/guias/`)
- [x] 2.1 Criar `guias/migracoes-e-drift.mdx` em `pt-BR` e `en` (comparar com banco, gerar migração SQL up/down nos 5 dialetos, `dbml diff --format sql --against`).
- [x] 2.2 Criar `guias/colaboracao-ao-vivo.mdx` em `pt-BR` e `en` (salas ao vivo, Relay vs P2P direto, QR code, Viewer/Seguir, interop).
- [x] 2.3 Criar `guias/agentes-ia-acp.mdx` em `pt-BR` e `en` (painel de agentes ACP no Desktop e Web, busca, seletor de modelo).
- [x] 2.4 Registrar os novos guias no manifesto de navegação (`sync-docs.mjs` → `manifest.json` + `search-index.json`) com paridade pt-BR/en e 0 avisos em `DOCS_STRICT=1`.

## 3. Atualização de guias e referências existentes (`pt-BR` e `en`)
- [x] 3.1 Atualizar `guias/editar-canvas-e-codigo.mdx` e `guias/organizar-diagrama.mdx` com copiar/recortar/colar/duplicar/selecionar tudo, menu de contexto, ordem das colunas, setas (`Alt+seta` no VS Code), alinhar/distribuir e nível de detalhe do cartão (`C`).
- [x] 3.2 Atualizar `referencia/dbml-visao-geral.mdx`, `referencia/dbml-tabelas.mdx` e `referencia/dbml-nao-suportado.mdx` com `TablePartial`, propriedades customizadas, `Records` e linhagem (`dep`).
- [x] 3.3 Atualizar `referencia/sidecar-layout.mdx` (`"detail"` e `"show_lineage"`), `referencia/atalhos.mdx` (via `gerado/acoes.json`), `referencia/cli.mdx` (`dbml run` sem arquivo, `dbml relay`, `dbml diff --format sql --against` + `gerado/cli.json`) e `referencia/vscode.mdx` (layout nativo, 5 views, `Ctrl+Alt+D`, `Alt+seta`, VS Code 1.106+ e `gerado/vscode.json`).
- [x] 3.4 Atualizar `ajuda/novidades.mdx` (via `product-guide.json` com `0.5.0` → `0.8.0`), `ajuda/atualizacoes.mdx` (CLI embutida no Desktop e `.pkg` no macOS), `comecar/instalacao-*.mdx`, `guias/conectar-banco.mdx` e `guias/comparar-versoes.mdx`.

## 4. Landing page e produto
- [x] 4.1 Atualizar `PRODUCT.md` para `v0.8.0` e o conjunto atual de capacidades.
- [x] 4.2 Atualizar `src/components/sections/Capabilities.tsx`, `AppShowcase.tsx`, `Hero.tsx`, `GpuiArchitecture.tsx`, `OpenSourceHub.tsx` e `src/hooks/useLatestRelease.ts` refletindo as entregas de `v0.8.0`.
- [x] 4.3 Revisar capturas de tela em `src/content/docs/capturas/` e `public/` (mantidas válidas no build atual).

## 5. Validação final
- [x] 5.1 Rodar `DOCS_STRICT=1 node scripts/sync-docs.mjs` para regenerar `manifest.json` e `search-index.json` com as novas páginas (78 páginas, 0 avisos).
- [x] 5.2 Rodar `npm test` (31/31) e `npm run build` (`tsc && vite build`) sem erros.
- [ ] 5.3 Validar visualmente no navegador (`npm run preview`) claro/escuro e pt-BR/en na home, vitrine e novas páginas de `/docs`.
