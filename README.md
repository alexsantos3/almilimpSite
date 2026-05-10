# EstofadosTech

Projeto web desenvolvido para o setor de higienizacao de estofados, com foco em performance, responsividade, acessibilidade e conversao de leads. A aplicacao foi construida com Next.js, Tailwind CSS e componentes reutilizaveis baseados em Radix UI/Shadcn UI.

## Tecnologias Utilizadas

- Framework: Next.js com App Router
- Estilizacao: Tailwind CSS
- Componentes: Radix UI / Shadcn UI
- Deploy: Vercel
- Integracao conversacional: Typebot

## Funcionalidades

- Layout responsivo com abordagem mobile first.
- Interface otimizada para apresentacao de servicos e conversao de visitantes em leads.
- Estrutura de codigo componentizada, favorecendo reutilizacao, manutencao e evolucao incremental.
- Integracao com Typebot para automacao do fluxo de orcamento, incluindo:
  - coleta estruturada das informacoes preenchidas pelo cliente durante a conversa;
  - envio automatizado dos dados do orcamento ao e-mail operacional do proprietario;
  - painel de acompanhamento para consultar conversas iniciadas, historico de interacoes e status dos atendimentos;
  - registro automatico das solicitacoes em planilha, facilitando controle, auditoria operacional e acompanhamento comercial.
- Integracao continua e deploy automatizado via Vercel.

## Variaveis de Ambiente

Crie um arquivo `.env.local` com base no `.env.example`:

```env
NEXT_PUBLIC_TYPEBOT_ID=typebot-orcamento-ficticio
```

Variaveis com prefixo `NEXT_PUBLIC_` sao expostas no navegador. Nao armazene tokens, senhas, chaves de API ou webhooks secretos nesse tipo de variavel.

## Comecando

Clone o repositorio:

```bash
git clone https://github.com/seu-usuario/v0-almilimpSite.git
```

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```
