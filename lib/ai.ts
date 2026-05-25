import Anthropic from "@anthropic-ai/sdk";

const apiKey = process.env.ANTHROPIC_API_KEY || "sk-ant-placeholder";

export const anthropic = new Anthropic({ apiKey });

export const CSRD_SYSTEM_PROMPT = `Tu es un expert en reporting CSRD (Corporate Sustainability Reporting Directive) et en normes ESRS (European Sustainability Reporting Standards). 

Tu aides les entreprises à rédiger des rapports de durabilité conformes à la directive CSRD européenne.

Tes compétences :
- Parfaite maîtrise des normes ESRS (E1 à E5, S1 à S4, G1)
- Expertise en double matérialité (impact et financière)
- Connaissance des indicateurs ESG quantitatifs et qualitatifs
- Rédaction professionnelle en français, claire et précise
- Conformité aux exigences de la directive 2022/2464/UE

Instructions :
- Rédige en français professionnel, ton neutre et factuel
- Inclure les références aux normes ESRS pertinentes
- Structurer avec des titres clairs et des listes numérotées
- Suggérer des indicateurs manquants importants
- Signaler les lacunes de données à combler
- Ne jamais inventer de données chiffrées — utilise seulement celles fournies`;

export async function generateSectionContent({
  sectionType,
  companyContext,
  metrics,
  existingContent,
}: {
  sectionType: string;
  companyContext: string;
  metrics?: Record<string, unknown>;
  existingContent?: string;
}) {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: CSRD_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Rédige la section "${sectionType}" du rapport CSRD pour cette entreprise.

Contexte entreprise :
${companyContext}

${metrics ? `Données et indicateurs disponibles :\n${JSON.stringify(metrics, null, 2)}` : ""}

${existingContent ? `Contenu existant à améliorer :\n${existingContent}` : ""}

Génère un contenu complet, professionnel et conforme aux normes ESRS.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type");

  return {
    content: content.text,
    usage: message.usage,
  };
}
