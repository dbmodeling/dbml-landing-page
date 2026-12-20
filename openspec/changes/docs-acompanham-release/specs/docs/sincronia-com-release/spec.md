# Spec Delta

## Purpose
Garantir que a documentação da landing descreva a versão que o usuário baixa na última release estável do GitHub.

## ADDED Requirements

### Requirement: Atualizar a cada release estável
O sistema SHALL abrir um PR que atualiza a documentação a partir da tag de cada release estável do dbmodeling/dbml, sem passo manual além do merge.

#### Scenario: Nova release estável
- **WHEN** a release v0.9.6 é publicada no GitHub
- **THEN** em até 6 horas existe um PR que coloca a 0.9.6 no topo da página Novidades e as referências da CLI e do VS Code na 0.9.6

#### Scenario: Pré-release
- **WHEN** uma pré-release é publicada
- **THEN** nenhum PR é aberto e a documentação continua na última release estável

### Requirement: Recusar documentação atrasada
O build do site MUST falhar com `DOCS_STRICT=1` quando `product-guide.json`, `gerado/cli.json` e `gerado/vscode.json` não estiverem na mesma versão, ou na versão de `DOCS_RELEASE_VERSION` quando definida.

#### Scenario: Referência de uma versão anterior
- **WHEN** o build roda com `DOCS_STRICT=1` e `gerado/vscode.json` na 0.9.3, com Novidades na 0.9.5
- **THEN** o build falha com uma mensagem que cita o arquivo e as duas versões

### Requirement: Avisar o que a release removeu
A sincronia SHALL listar as páginas que ainda citam uma configuração ou um comando do VS Code removido na release, e o PR MUST sair como rascunho nesse caso.

#### Scenario: Configuração removida
- **WHEN** a release remove `dbmodeling.acpCommand` e um guia ainda cita `dbmodeling.acpCommand`
- **THEN** a sincronia sai com erro, cita o guia e a configuração, e o PR é aberto como rascunho
