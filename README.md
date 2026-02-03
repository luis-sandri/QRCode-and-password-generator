# QRCode and Password Generator

Uma pequena ferramenta CLI em Node.js para gerar QR Codes e senhas aleatórias a partir do terminal.

## Conteúdo principal do projeto
- `src/index.js` — ponto de entrada da aplicação.
- `src/prompts-schema/` — esquemas de prompt (menu principal e inputs específicos).
- `src/services/qr-code/` — lógica de geração de QR Code (usa `qrcode-terminal`).
- `src/services/password/` — lógica de geração de senhas (usa variáveis de ambiente para configurar o tipo de caracteres e comprimento).

## Funcionalidades
- Gerar um QR Code a partir de uma URL.
- Gerar senhas aleatórias configuráveis por variáveis de ambiente:
  - inclusão de letras maiúsculas/minúsculas
  - inclusão de números
  - inclusão de caracteres especiais
  - tamanho da senha

## Tecnologias
- Node.js
- Dependências usadas (conforme código): `prompt`, `chalk`, `qrcode-terminal`

## Pré-requisitos
- Node.js (recomenda-se v14+)
- NPM ou Yarn

## Instalação
1. Clone o repositório:
   git clone https://github.com/luis-sandri/QRCode-and-password-generator.git

2. Instale as dependências:
   npm install
   # ou
   yarn install

## Como executar
A partir da raiz do projeto:

  node src/index.js

Ao iniciar a aplicação, será exibido um prompt com a opção:
- `1` — Gerar QR Code
- `2` — Gerar Password

### Gerar QR Code
- Escolha `1`.
- Informe o link (URL) que será convertido em QR Code.
- Escolha o tipo:
  - `1` — QR Code normal
  - `2` — QR Code em formato menor (para terminal)

Se escolher o tipo `2`, o QR para terminal será gerado com a opção `small` ativada.

### Gerar Password
- Escolha `2`.
- A geração da senha depende de variáveis de ambiente que controlam quais caracteres são permitidos e o tamanho da senha.

Variáveis de ambiente usadas (valores esperados):
- `UPPERCASE_LETTERS` — "true" para incluir letras maiúsculas
- `LOWERCASE_LETTERS` — "true" para incluir letras minúsculas
- `NUMBERS` — "true" para incluir números
- `SPECIAL_CHARACTERS` — "true" para incluir caracteres especiais
- `PASSWORD_LENGTH` — número (ex.: `12`) definindo o comprimento da senha

Exemplo (Linux/macOS):
  UPPERCASE_LETTERS=true LOWERCASE_LETTERS=true NUMBERS=true SPECIAL_CHARACTERS=false PASSWORD_LENGTH=12 node src/index.js

Exemplo (PowerShell):
  $env:UPPERCASE_LETTERS="true"; $env:LOWERCASE_LETTERS="true"; $env:NUMBERS="true"; $env:SPECIAL_CHARACTERS="false"; $env:PASSWORD_LENGTH="12"; node src/index.js

Observação: o projeto lê `process.env` diretamente (não usa `dotenv` por padrão). Se preferir usar um arquivo `.env`, pode adicionar `dotenv` e carregá-lo no início (`src/index.js`).

## Exemplo de uso
- QR Code:
  - Selecionar `1`
  - Link: `https://example.com`
  - Tipo: `1`
  - Resultado: o QR Code será exibido no terminal.

- Password:
  - Definir variáveis de ambiente conforme acima
  - Selecionar `2`
  - Resultado: a senha gerada é exibida no console.

## Sugestões de melhorias
- Adicionar um `package.json` com scripts (`start`, `test`) se ainda não existir.
- Incluir suporte a `.env` via `dotenv` para facilitar configuração.
- Permitir passar parâmetros via linha de comando (ex.: `--qr <url>` ou `--password`) para uso direto sem prompts.
- Adicionar testes automatizados.
- Adicionar opções de saída do QR Code para arquivo de imagem (PNG) usando uma biblioteca que gere imagens (ex.: `qrcode`).

## Contribuição
Contribuições são bem-vindas. Abra uma issue para discutir mudanças ou envie um pull request com pequenas melhorias.

## Licença
Nenhuma licença foi especificada neste repositório. Recomenda-se adicionar uma licença (ex.: MIT) no arquivo `LICENSE`.