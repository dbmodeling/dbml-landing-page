# Tarefas

## 1. Correção imediata (0.9.5)

- [x] 1.1 Copiar `assets/product-guide.json` da tag v0.9.5 (Novidades com 0.9.4 e 0.9.5)
- [x] 1.2 Regenerar `gerado/vscode.json` e `gerado/cli.json` da v0.9.5
- [x] 1.3 `referencia/vscode.mdx` (pt-BR e en): "Ir para tabela" `Ctrl+Alt+G` / `Cmd+Alt+G` e view **Agente**
- [x] 1.4 `guias/agentes-ia-acp.mdx` (pt-BR e en): tirar `acpCommand`/`acpArgs` e explicar o agente no VS Code (`dbml acp-bridge`, CLI no `PATH`)
- [x] 1.5 Tirar o `.vsix` da landing e dos guias (decisão de 20/12, dbmodeling/dbml#308)

## 2. Sincronia automática

- [x] 2.1 `scripts/sync-release.mjs`: dada a tag, gera `gerado/vscode.json` (confere byte a byte com a 0.9.3), atualiza `gerado/cli.json` pela ajuda da CLI e copia `product-guide.json`
- [x] 2.2 Workflow `sincronizar-release.yml` (a cada 6 horas, à mão e por `repository_dispatch`) que abre ou atualiza o PR
- [x] 2.3 Checagem de versão no `prebuild` (`DOCS_STRICT=1` falha) e aviso de configuração ou comando removido
- [x] 2.4 Documentar o fluxo no README
- [ ] 2.5 Ligar "Allow GitHub Actions to create and approve pull requests" no repositório (mantenedor)
- [ ] 2.6 (Opcional) No `release.yml` do produto, disparar `repository_dispatch` `dbml-release` depois do `publish`, para o PR sair na hora em vez de esperar até 6 horas
