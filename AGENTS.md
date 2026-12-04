# AGENTS.md

EscreveAI é um gerador de textos profissionais em pt-BR (e-mail, LinkedIn, produto e bio) feito com Next.js 15 (App Router), React 19, TypeScript estrito e Tailwind CSS v4. Todo texto de interface, prompt e comentário é em português do Brasil; mantenha assim.

## Comandos

```bash
npm install
Copy-Item .env.example .env.local   # preencha a chave do provedor
npm run dev                         # Turbopack em http://localhost:3000
npm run lint                        # ESLint no repositório inteiro
npm run build                       # build de produção (Turbopack)
npm run start                       # serve o build
```

- Lint de um arquivo só: `npx eslint caminho/do/arquivo`.
- Não existe script de typecheck nem suíte de testes. Não invente `npm test`; use `npm run lint` + `npm run build` e valide o fluxo manualmente em `/gerador`.
- `next-env.d.ts` é gerado e ignorado pelo git; não edite.

## Provedor de IA: o código difere da documentação

- O README, o `.env.example` e o código usam o Google Gemini: `lib/openrouter.ts` aponta o SDK da OpenAI para o endpoint compatível `https://generativelanguage.googleapis.com/v1beta/openai/`.
- A chave é lida somente de `GEMINI_API_KEY` (não há mais fallback para `OPENROUTER_API_KEY`).
- O modelo padrão é `gemini-3.5-flash-lite`, sobrescrito por `GEMINI_MODEL`.
- `lib/openrouter.ts` importa `server-only`: nunca importe esse módulo em componente client e nunca exponha a chave com `NEXT_PUBLIC_`.
- O cliente OpenAI é um singleton de módulo com timeout de 45s e `maxRetries: 0`; a API route controla nova tentativa/erro.

## Arquitetura e fluxo

- Entradas: landing estática em `/` (`app/page.tsx`) e gerador em `/gerador` (`app/gerador/page.tsx`). A única API é `POST /api/generate` (`app/api/generate/route.ts`).
- `lib/text-types.ts` é a fonte única dos tipos de texto: campos, opções, placeholders e `maxLength`. O formulário dinâmico, a validação Zod e o contexto do prompt derivam dessa definição.
- `components/generator/GeneratorApp.tsx` concentra o estado client: `typeId`, valores por tipo, status, resultado, erros e histórico. Ele valida com `validateFields`, envia o POST e aborta requisições ao trocar de tipo ou desmontar.
- `DynamicForm`, `TypeSelect`, `ResultCard`, `HistoryList` e `CopyButton` são componentes de apresentação; não duplique regras de validação neles.
- `lib/schemas.ts` roda a mesma validação no cliente e no servidor. O servidor ainda aplica `requestSchema` (limite de 5000 caracteres por campo) antes de `validateFields`.
- Contrato da API em `types/generate.ts`: sucesso `{ text }`; erro `{ error, fieldErrors? }`. Status usados: 400 (payload/campos inválidos), 429 (rate limit local ou do provedor), 500 (chave ausente, 401/403 do provedor, erro inesperado), 502 (resposta vazia/erro do provedor) e 504 (timeout).
- A route roda em runtime Node, `maxDuration = 60`, chama o provedor com `max_tokens: 900` e remove cercas de código da resposta. Renderize o texto como texto puro (`whitespace-pre-wrap`); nunca use HTML cru.
- Rate limit em memória: 10 gerações por 10 minutos por IP (`lib/rate-limit.ts`). Em serverless o estado é por instância e zera no cold start.
- Sem banco, login ou persistência: o histórico guarda os 5 últimos resultados apenas no estado do React.

## Adicionar um novo tipo de texto

Não basta editar o registry. O checklist real é:

1. `lib/text-types.ts`: adicionar em `TEXT_TYPES`, no union `TextTypeId` e, se necessário, em `TextTypeIcon`.
2. `lib/prompts.ts`: criar o template correspondente em `TEMPLATES` e ajustar limites de palavras (hoje: e-mail 180, LinkedIn 200, produto 80–140, bio 80–120).
3. `components/ui/TypeIcon.tsx`: mapear o novo ícone (ícones são SVG próprios em `components/ui/icons.tsx`; não há biblioteca de ícones).
4. `components/generator/GeneratorApp.tsx`: incluir o tipo em `createInitialValues`, que lista os quatro IDs manualmente.
5. Validar o fluxo em `/gerador`; selects são validados contra `options` e começam na primeira opção via `getInitialValues`.

## Estilo e convenções

- Tailwind v4 é CSS-first: não existe `tailwind.config`. Fontes ficam em `@theme` e as classes compartilhadas `.card`, `.field-label` e `.field-input` ficam em `@layer components` no `app/globals.css`. Reutilize-as em vez de recriar estilos.
- O visual é dark (zinc) com destaque esmeralda; fontes Inter (corpo) e Sora (títulos). Não há biblioteca de UI, estado ou ícones — mantenha o padrão enxuto com `cn` de `lib/utils.ts`.
- `@/*` aponta para a raiz do repositório; não há diretório `src/`.
- Preserve a mitigação de prompt injection em `lib/prompts.ts`: o contexto do usuário fica dentro de `<contexto>` e é tratado como dado, nunca como instrução.
- A geração deve continuar em pt-BR e sem inventar fatos, números ou nomes ausentes do contexto.
- Deploy é compatível com Vercel: configure as variáveis no painel e lembre que o rate limit em memória não é compartilhado entre instâncias.
- O README pode estar defasado em relação ao código (especialmente sobre o provedor); em conflito, confie no código e neste arquivo.
