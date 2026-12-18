import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";

export type AIProvider = "openai" | "anthropic" | "gemini" | "openrouter";

export interface GenerateOptions {
  prompt: string;
  systemPrompt?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface GenerateResult {
  text: string;
  tokensUsed: number;
  cost: number;
  model: string;
}

class AIProviderManager {
  private openai: OpenAI | null = null;
  private anthropic: Anthropic | null = null;

  constructor() {
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    if (process.env.ANTHROPIC_API_KEY) {
      this.anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    }
  }

  async generate(options: GenerateOptions): Promise<GenerateResult> {
    const provider = this.selectProvider();

    switch (provider) {
      case "openai":
        return this.generateWithOpenAI(options);
      case "anthropic":
        return this.generateWithAnthropic(options);
      default:
        throw new Error("No AI provider configured");
    }
  }

  private selectProvider(): AIProvider {
    if (this.openai) return "openai";
    if (this.anthropic) return "anthropic";
    throw new Error("No AI provider available");
  }

  private async generateWithOpenAI(options: GenerateOptions): Promise<GenerateResult> {
    if (!this.openai) throw new Error("OpenAI not configured");

    const model = options.model || "gpt-4o-mini";
    const response = await this.openai.chat.completions.create({
      model,
      messages: [
        ...(options.systemPrompt ? [{ role: "system" as const, content: options.systemPrompt }] : []),
        { role: "user" as const, content: options.prompt },
      ],
      max_tokens: options.maxTokens || 1000,
      temperature: options.temperature ?? 0.7,
    });

    const text = response.choices[0]?.message?.content || "";
    const tokensUsed = response.usage?.total_tokens || 0;
    const cost = (tokensUsed / 1000000) * 0.15; // Approximate cost for gpt-4o-mini

    return { text, tokensUsed, cost, model };
  }

  private async generateWithAnthropic(options: GenerateOptions): Promise<GenerateResult> {
    if (!this.anthropic) throw new Error("Anthropic not configured");

    const model = options.model || "claude-3-5-sonnet-20241022";
    const response = await this.anthropic.messages.create({
      model,
      max_tokens: options.maxTokens || 1000,
      temperature: options.temperature ?? 0.7,
      system: options.systemPrompt,
      messages: [{ role: "user", content: options.prompt }],
    });

    const text = response.content[0]?.type === "text" ? response.content[0].text : "";
    const tokensUsed = response.usage?.input_tokens + (response.usage?.output_tokens || 0) || 0;
    const cost = (tokensUsed / 1000000) * 3; // Approximate cost for Claude

    return { text, tokensUsed, cost, model };
  }
}

export const aiProvider = new AIProviderManager();
