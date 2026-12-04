# EscreveAI

Gerador de textos com IA para emails profissionais, posts de LinkedIn, descrições de produto e bios profissionais. Escolha o tipo, preencha o contexto e copie o texto pronto.

## Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- **Tailwind CSS v4**
- **Google Gemini** (endpoint compatível com OpenAI, Chat Completions)
- **Zod** para validação compartilhada entre cliente e servidor

## Como rodar

```bash
npm install
```

Crie o arquivo de variáveis de ambiente:

```powershell
Copy-Item .env.example .env.local
```

Preencha `GEMINI_API_KEY` com sua chave do Google AI Studio e rode:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A chave fica apenas no servidor, usada pela API route `/api/generate`.

## Scripts

| Script | Descrição |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento (Turbopack) |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |

## Estrutura

```
app/
  page.tsx                  # landing page
  gerador/page.tsx          # tela principal
  api/generate/route.ts     # única porta para o Google Gemini
components/
  landing/                  # hero, tipos de texto, como funciona, footer
  generator/                # formulário dinâmico, resultado, histórico
  ui/                       # botões, ícones, copiar, logo
lib/
  text-types.ts             # registry dos tipos de texto e campos
  schemas.ts                # validação derivada do registry
  prompts.ts                # system prompt + templates por tipo
  openrouter.ts             # client Gemini (server-only)
  rate-limit.ts             # limite em memória por IP
types/
  generate.ts               # contratos da API e do histórico
```

## Decisões de arquitetura

- **Registry único** em `lib/text-types.ts`: o formulário, a validação e o prompt são derivados da mesma definição. Adicionar um novo tipo de texto exige mexer em um só lugar (mais o template do prompt).
- **Google Gemini**: a geração usa o SDK da OpenAI apenas como cliente compatível, apontando para `https://generativelanguage.googleapis.com/v1beta/openai/`. O modelo padrão é `gemini-3.5-flash-lite` e pode ser trocado por `GEMINI_MODEL`.
- **Validação em duas camadas**: o mesmo `validateFields` roda no cliente (feedback imediato) e no servidor (fonte da verdade). A API também limita o tamanho dos campos e o tamanho da resposta da IA.
- **Saída como texto puro**: o resultado é renderizado com `whitespace-pre-wrap`, nunca com HTML cru.
- **Histórico em memória**: os últimos 5 textos vivem no estado do React e somem ao recarregar. Não há banco, login ou persistência.
- **Rate limit**: 10 gerações por 10 minutos por IP, em memória. Em serverless (Vercel) o estado é por instância e zera no cold start; para produção real, troque por Redis/Upstash.
- **Prompt injection**: o contexto do usuário é delimitado por `<contexto>` e o system prompt orienta a tratá-lo como dado, não como instrução. É uma mitigação, não uma garantia.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `GEMINI_API_KEY` | sim | Chave do Google Gemini, usada apenas no servidor |
| `GEMINI_MODEL` | não | Modelo de geração (padrão: `gemini-3.5-flash-lite`) |

## Deploy

Compatível com a Vercel. Configure as variáveis de ambiente no painel do projeto e faça o deploy. A API route usa runtime Node.js com `maxDuration` de 60 segundos.
