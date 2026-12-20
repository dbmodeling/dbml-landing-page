# Proposta: documentação acompanha cada release do produto (`docs-acompanham-release`)

Issue: dbmodeling/dbml-landing-page#11. **Decisão do mantenedor (20/12/2026):** a documentação da landing precisa acompanhar cada release do GitHub.

## Por quê

A documentação ficou para trás duas vezes em uma semana: em 18/12 estava na 0.8.0 com o app na 0.9.3 (corrigido à mão no PR #10) e em 20/12 estava na 0.9.3 com o app na 0.9.5. A página Novidades não tinha a 0.9.4 nem a 0.9.5, a referência do VS Code dava `Ctrl+Shift+O` para "Ir para tabela" (agora `Ctrl+Alt+G`) e o guia de agentes citava `dbmodeling.acpCommand` e `dbmodeling.acpArgs`, removidos na 0.9.5. A cópia era manual: o `scripts/sync-docs.mjs` procura `docs/site` no repo do produto, que não existe, e cai no conteúdo versionado.

## O que muda

- Script `scripts/sync-release.mjs`: a partir de um checkout da tag e do binário `dbml` da release, copia `product-guide.json`, gera `gerado/vscode.json` e atualiza `gerado/cli.json`. Acusa páginas que ainda citam configurações ou comandos removidos.
- Workflow `.github/workflows/sincronizar-release.yml`: a cada 6 horas (e à mão ou por `repository_dispatch`), abre ou atualiza um PR quando a documentação não está na última release estável.
- `prebuild` confere que Novidades e as referências estão na mesma versão; com `DOCS_STRICT=1`, a diferença falha o build.
- Correção imediata para a 0.9.5 (Novidades, referências, atalho do VS Code, guia de agentes no VS Code).
- A extensão do VS Code passa a ser citada só pelo Marketplace, sem download do `.vsix` (decisão de 20/12, dbmodeling/dbml#308).

## Capabilities

### Capabilities novas
- `docs/sincronia-com-release`: a documentação publicada corresponde sempre à última release estável.

### Capabilities modificadas
- (nenhuma)

## Fora de escopo

- Reescrever guias por causa de recursos novos (cada change de recurso atualiza o guia dela).
- Documentação por versão (um site por release).
- Gerar `gerado/cli.json` a partir do próprio clap no repo do produto (hoje vem da ajuda da CLI; os apelidos dos valores já documentados são mantidos).

## Impacto

- `scripts/sync-release.mjs`, `scripts/release-sync/`, `package.json` (`prebuild`, `test:sync`, `sync-release`), `.github/workflows/sincronizar-release.yml`, `README.md`.
- `src/content/docs/product-guide.json`, `src/content/docs/gerado/{cli,vscode}.json` e guias de VS Code e agentes.
- `src/components/ui/DownloadCTA.tsx`, `src/components/layout/Footer.tsx` e `Navbar.tsx` (sem `.vsix`).
- O workflow precisa de "Allow GitHub Actions to create and approve pull requests" nas configurações do repositório.
