export const TONES = [
  "Formal",
  "Amigável",
  "Direto",
  "Persuasivo",
  "Empático",
] as const;

export type Tone = (typeof TONES)[number];

export const LINKEDIN_GOALS = [
  "Gerar autoridade",
  "Aumentar engajamento",
  "Divulgar um produto",
  "Atrair oportunidades",
] as const;

export type FieldKind = "text" | "textarea" | "select";

export type FieldDef = {
  name: string;
  label: string;
  kind: FieldKind;
  placeholder: string;
  options?: readonly string[];
  maxLength: number;
  rows?: number;
};

export type TextTypeIcon = "mail" | "linkedin" | "package" | "user";

export type TextTypeDefinition = {
  id: TextTypeId;
  label: string;
  shortLabel: string;
  description: string;
  icon: TextTypeIcon;
  fields: readonly FieldDef[];
};

export type TextTypeId = "email" | "linkedin" | "product" | "bio";

export const TEXT_TYPES = {
  email: {
    id: "email",
    label: "Email profissional",
    shortLabel: "Email",
    description:
      "Mensagens claras e bem estruturadas, da saudação ao fechamento.",
    icon: "mail",
    fields: [
      {
        name: "recipient",
        label: "Para quem",
        kind: "text",
        placeholder: "Ex.: Marina, gerente de marketing da Acme",
        maxLength: 160,
      },
      {
        name: "subject",
        label: "Assunto",
        kind: "text",
        placeholder: "Ex.: Proposta de parceria para o segundo semestre",
        maxLength: 160,
      },
      {
        name: "tone",
        label: "Tom",
        kind: "select",
        placeholder: "Escolha o tom",
        options: TONES,
        maxLength: 40,
      },
    ],
  },
  linkedin: {
    id: "linkedin",
    label: "Post para LinkedIn",
    shortLabel: "LinkedIn",
    description:
      "Posts com gancho, ideia central e um convite claro à conversa.",
    icon: "linkedin",
    fields: [
      {
        name: "topic",
        label: "Tema do post",
        kind: "text",
        placeholder: "Ex.: O que aprendi liderando um time remoto",
        maxLength: 160,
      },
      {
        name: "goal",
        label: "Objetivo",
        kind: "select",
        placeholder: "Escolha o objetivo",
        options: LINKEDIN_GOALS,
        maxLength: 40,
      },
      {
        name: "tone",
        label: "Tom",
        kind: "select",
        placeholder: "Escolha o tom",
        options: TONES,
        maxLength: 40,
      },
    ],
  },
  product: {
    id: "product",
    label: "Descrição de produto",
    shortLabel: "Produto",
    description:
      "Textos de vitrine que transformam diferenciais em benefícios.",
    icon: "package",
    fields: [
      {
        name: "productName",
        label: "Nome do produto",
        kind: "text",
        placeholder: "Ex.: Cafeteira elétrica Compact Pro",
        maxLength: 160,
      },
      {
        name: "audience",
        label: "Público-alvo",
        kind: "text",
        placeholder: "Ex.: Pessoas que trabalham em casa e tomam café o dia todo",
        maxLength: 160,
      },
      {
        name: "highlights",
        label: "Diferenciais",
        kind: "textarea",
        placeholder:
          "Liste os principais diferenciais, um por linha. Ex.:\nPrepara o café em 40 segundos\nReservatório removível de 1,5 L\nDesliga automaticamente",
        maxLength: 1200,
        rows: 5,
      },
    ],
  },
  bio: {
    id: "bio",
    label: "Bio profissional",
    shortLabel: "Bio",
    description:
      "Uma apresentação curta, em primeira pessoa, com posicionamento claro.",
    icon: "user",
    fields: [
      {
        name: "name",
        label: "Nome",
        kind: "text",
        placeholder: "Ex.: Ana Ribeiro",
        maxLength: 160,
      },
      {
        name: "role",
        label: "Cargo ou área",
        kind: "text",
        placeholder: "Ex.: Product Designer",
        maxLength: 160,
      },
      {
        name: "experience",
        label: "Experiência e conquistas",
        kind: "textarea",
        placeholder:
          "Ex.: 6 anos em produtos B2B SaaS. Redesenhei o onboarding e dobrei a ativação. Lidero um time de 3 designers.",
        maxLength: 1200,
        rows: 5,
      },
      {
        name: "tone",
        label: "Tom",
        kind: "select",
        placeholder: "Escolha o tom",
        options: TONES,
        maxLength: 40,
      },
    ],
  },
} as const satisfies Record<TextTypeId, TextTypeDefinition>;

export const TEXT_TYPE_IDS = Object.keys(TEXT_TYPES) as TextTypeId[];

export function isTextTypeId(value: unknown): value is TextTypeId {
  return typeof value === "string" && value in TEXT_TYPES;
}

export function getTextType(typeId: TextTypeId): TextTypeDefinition {
  return TEXT_TYPES[typeId];
}

export function getInitialValues(typeId: TextTypeId): Record<string, string> {
  const definition = getTextType(typeId);

  return Object.fromEntries(
    definition.fields.map((field) => [
      field.name,
      field.kind === "select" ? (field.options?.[0] ?? "") : "",
    ]),
  );
}
