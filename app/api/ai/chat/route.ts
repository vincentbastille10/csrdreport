import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const requestSchema = z.object({
  sectionType: z.string(),
  reportId: z.string(),
  companyContext: z.string(),
  metrics: z.record(z.unknown()).optional(),
  existingContent: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const { auth } = await import("@/lib/auth");
  const { anthropic } = await import("@/lib/ai");
  const { db } = await import("@/lib/db");
  const { aiGenerations, subscriptions } = await import("@/db/schema");
  const { eq } = await import("drizzle-orm");

  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const validated = requestSchema.safeParse(body);
  if (!validated.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { sectionType, reportId, companyContext, metrics, existingContent } = validated.data;

  // Check subscription plan limits
  const sub = await db.query.subscriptions.findFirst({
    where: eq(subscriptions.userId, session.user.id),
  });
  const plan = sub?.plan ?? "free";
  if (plan === "free") {
    return NextResponse.json(
      { error: "L'IA nécessite un abonnement Pro ou Enterprise." },
      { status: 403 }
    );
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const streamResponse = anthropic.messages.stream({
          model: "claude-sonnet-4-6",
          max_tokens: 4096,
          system: `Tu es un expert en reporting CSRD/ESRS. Rédige des sections de rapport de durabilité professionnelles, conformes aux normes européennes. Réponds en français.`,
          messages: [
            {
              role: "user",
              content: `Rédige la section "${sectionType}" du rapport CSRD.

Contexte entreprise :
${companyContext}

${metrics ? `Données ESG disponibles :\n${JSON.stringify(metrics, null, 2)}` : ""}
${existingContent ? `Contenu existant à améliorer :\n${existingContent}` : ""}

Génère un contenu complet, structuré et conforme aux normes ESRS.`,
            },
          ],
        });

        for await (const event of streamResponse) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`));
          }
        }

        const finalMessage = await streamResponse.finalMessage();
        await db.insert(aiGenerations).values({
          userId: session.user.id,
          reportId,
          model: "claude-sonnet-4-6",
          inputTokens: finalMessage.usage.input_tokens,
          outputTokens: finalMessage.usage.output_tokens,
        });

        controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
        controller.close();
      } catch {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: "Generation failed" })}\n\n`));
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
