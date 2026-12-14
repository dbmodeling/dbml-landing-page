# Proposta: Atualizar site, vitrine interativa e documentação para v0.8.0 (`atualizar-site-e-docs-v0-8`)

## Por quê

O repositório `../dbml` (landing page, vitrine interativa do canvas e portal de documentação bilíngue pt-BR/en) está congelado na versão **`0.4.3`** (estado de 08/12, `a649d1b`), com `PRODUCT.md` ainda citando `v0.1.4` e `src/vendor/canvas-web/` com um Wasm anterior às entregas de **`v0.5.0` → `v0.8.0`** em `../db_modeling`.

Desde a `0.4.3`, o DB Modeling ganhou funcionalidades centrais que ainda não aparecem na landing page nem na documentação publicada:

1. **Edição básica no canvas (Desktop, Web e VS Code — `0.8.0`)**: copiar/recortar/colar DBML puro em cascata, duplicar, selecionar tudo, menu do botão direito (mouse e teclado), reordenação de colunas no inspector, mover tabelas com setas (`Alt+seta` no VS Code), 8 ações de alinhar/distribuir e 3 níveis de detalhe do cartão (`todas as colunas`, `só chaves`, `só cabeçalho`) persistidos no sidecar (`"detail"`).
2. **Migração SQL (up/down) e drift contra banco ao vivo (`0.8.0`)**: comparação contra git HEAD e contra banco real (Postgres, MySQL, SQLite, SQL Server, Oracle), geração de scripts `ALTER` up/down com avisos de operações destrutivas, trazer alterações do banco para o modelo e comandos `dbml diff --format sql --against`.
3. **Paridade DBML 2025–2026 (`0.8.0`)**: `TablePartial` (`~partial`), propriedades customizadas, `Records` (dados de exemplo) e linhagem de dados (`dep`).
4. **Colaboração ao vivo — Relay, `dbml relay` e P2P WebRTC (`0.6.0`, `0.7.0`, `0.7.1`)**: salas em tempo real com criptografia ponta a ponta (E2EE, chave só no `#k=` do link), `dbml relay`, P2P com fallback automático para relay, sala P2P direta sem servidor (QR code e reconexão automática até 3 vezes), interop entre Desktop/Web/VS Code, Viewer e modo Seguir.
5. **Agentes de IA via ACP (`0.8.0`)**: painel de agentes integrado no Desktop e Web com descoberta, busca, refresh e seletor de modelo.
6. **Layout nativo na Extensão VS Code (`0.5.0`)**: diagrama seguindo o tema do VS Code, views `Schema`, `Relationships`, `Problems` e `Connections` na Activity Bar, `Properties` na Secondary Sidebar, texto e diagrama em duas abas (`Ctrl+Alt+D`), arrasto de coluna para criar relação, requisito VS Code 1.106+ e `.vsix` em cada Release.
7. **CLI `dbml` embutida no Desktop + `dbml run` sem arquivo (`0.7.1`)**: a CLI vem instalada e atualizada junto com o Desktop (com detecção de `.pkg` no macOS), e `dbml run` sem caminho abre a pasta atual.

## O que muda

1. **Sincronização técnica com `../db_modeling`**:
   - Executar `node scripts/sync-docs.mjs` após o build da `v0.8.0` em `../db_modeling` para atualizar `src/vendor/canvas-web/` (`readonly.js`, `dbml_wasm_bg.wasm`, `.d.ts`), `src/content/docs/product-guide.json`, `src/content/docs/gerado/`, `manifest.json` e `search-index.json`.
2. **Atualização do portal de documentação (`src/content/docs/{pt-BR,en}/`)**:
   - **Guias novos** (pt-BR e en):
     - `guias/colaboracao-ao-vivo.mdx` (salas ao vivo, Relay vs P2P direto, QR code, Viewer/Seguir, interop Desktop/Web/VS Code).
     - `guias/agentes-ia-acp.mdx` (integração ACP no Desktop e Web, seleção de agente/modelo, permissões).
     - `guias/migracoes-e-drift.mdx` (comparar com banco ao vivo, gerar migrações SQL up/down nos 5 dialetos, trazer drift para o modelo, uso em CI).
   - **Guias e referências atualizados** (pt-BR e en):
     - `guias/editar-canvas-e-codigo.mdx` e `guias/organizar-diagrama.mdx`: copiar/colar/duplicar/selecionar tudo, menu de contexto, ordem das colunas, setas / Alt+seta, alinhar/distribuir e nível de detalhe do cartão.
     - `guias/comparar-versoes.mdx` e `guias/conectar-banco.mdx`: modo Comparar contra banco + geração de migração.
     - `referencia/dbml-visao-geral.mdx`, `referencia/dbml-tabelas.mdx`, `referencia/dbml-nao-suportado.mdx` (e novas seções/páginas): `TablePartial`, propriedades customizadas, `Records` e linhagem (`dep`).
     - `referencia/atalhos.mdx`, `referencia/cli.mdx`, `referencia/sidecar-layout.mdx` (`"detail"`, `"show_lineage"`), `referencia/vscode.mdx` (layout nativo, Alt+seta, Properties).
     - `ajuda/novidades.mdx` e `ajuda/atualizacoes.mdx` (auto-update + CLI embutida no Desktop).
   - Atualizar `src/docs/navigation.ts`, `src/docs/shortcuts.ts` e `src/docs/i18n.ts` com as novas rotas e traduções.
3. **Atualização da landing page e vitrine (`src/components/sections/` e `PRODUCT.md`)**:
   - Atualizar `Capabilities.tsx`, `AppShowcase.tsx`, `Hero.tsx`, `GpuiArchitecture.tsx`, `OpenSourceHub.tsx` e `ProblemSplit.tsx` destacando migrações SQL/drift, colaboração ao vivo P2P, agentes ACP, DBML 2025–2026 e edição completa no canvas.
   - Atualizar `PRODUCT.md` com a versão `v0.8.0` e o escopo atual do produto.
   - Atualizar links/instruções de download e versões exibidas no site.

## Capabilities

### Capabilities novas
- `site-v0-8-showcase`: landing page e vitrine interativa atualizadas com o engine `v0.8.0` e os novos diferenciais do produto.
- `docs-portal-v0-8`: documentação bilíngue (pt-BR/en), navegação, busca e exemplos sincronizados com a `v0.8.0` de `../db_modeling`.

### Capabilities modificadas
- (nenhuma em `openspec/specs/`)

## Fora de escopo

- Alterar o motor Rust ou o comportamento do `canvas-web` (escopo de `../db_modeling`).
- Mudanças de identidade visual fora das diretrizes já estabelecidas em `DESIGN.md`.

## Impacto

- **Vendor / Engine**: `src/vendor/canvas-web/*` (bundle `readonly.js` + `dbml_wasm_bg.wasm` atualizado).
- **Documentação**: `src/content/docs/{pt-BR,en}/**`, `src/content/docs/{manifest,search-index,product-guide}.json`, `src/docs/{navigation,shortcuts,i18n}.ts`.
- **Landing page**: `src/components/sections/*.tsx`, `PRODUCT.md`.
- **Dependência**: requer que a OpenSpec irmã `../db_modeling/openspec/changes/atualizar-docs-e-release-v0-8/` tenha gerado o build `v0.8.0` antes de rodar `scripts/sync-docs.mjs`.
