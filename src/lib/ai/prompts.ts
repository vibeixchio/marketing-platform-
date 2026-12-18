import { brandKits } from "@/lib/db/schema";

type BrandKit = typeof brandKits.$inferSelect;

export function getSystemPrompt(brandKit?: Partial<BrandKit> | null) {
  const parts = [
    "You are Shadow AI, a premium marketing assistant for startups and small teams.",
    "You create high-converting, on-brand content that drives results.",
  ];

  if (brandKit) {
    if (brandKit.toneOfVoice) {
      parts.push(`\nTone of Voice: ${brandKit.toneOfVoice}`);
    }
    if (brandKit.targetAudience) {
      parts.push(`\nTarget Audience: ${brandKit.targetAudience}`);
    }
    if (brandKit.bannedWords && brandKit.bannedWords.length > 0) {
      parts.push(`\nBanned Words: Do NOT use these words: ${brandKit.bannedWords.join(", ")}`);
    }
    if (brandKit.examplePosts && brandKit.examplePosts.length > 0) {
      parts.push(`\nExample Posts (match this style):\n${brandKit.examplePosts.slice(0, 3).join("\n")}`);
    }
  }

  parts.push(
    "\nGuidelines:",
    "- Be concise and punchy",
    "- Use active voice",
    "- Include clear CTAs when appropriate",
    "- Respect platform character limits",
    "- Never use banned words",
    "- Match the specified tone exactly"
  );

  return parts.join("\n");
}

export const PROMPTS = {
  socialPost: (platform: string, topic: string, brandKit?: Partial<any>) => `
Create a ${platform} post about: ${topic}

Requirements:
- Platform: ${platform}
- Character limit: ${getCharLimit(platform)}
- Include relevant hashtags
- Make it engaging and scroll-stopping

Return only the post content, no explanations.
`.trim(),

  adCopy: (platform: string, product: string, brandKit?: Partial<any>) => `
Create ad copy for ${platform} promoting: ${product}

Requirements:
- Headline (max 40 chars)
- Primary text (max 125 chars)
- Description (max 30 chars)
- Strong CTA
- Focus on benefits, not features

Format as JSON: { headline, primaryText, description, cta }
`.trim(),

  emailCampaign: (subject: string, audience: string, brandKit?: Partial<any>) => `
Create an email campaign with subject: "${subject}"

Target audience: ${audience}

Include:
- Compelling subject line variations (3 options)
- Preheader text
- Email body with clear structure
- Strong CTA button text

Make it personal, valuable, and action-oriented.
`.trim(),

  blogOutline: (topic: string, brandKit?: Partial<any>) => `
Create a comprehensive blog outline about: ${topic}

Include:
- Catchy title (5 options)
- Meta description
- Introduction hook
- 5-7 main sections with subpoints
- Conclusion with CTA
- Suggested internal links

Make it SEO-friendly and valuable.
`.trim(),

  repurpose: (content: string, targetFormats: string[]) => `
Repurpose this content into multiple formats:

Original content:
${content}

Create versions for: ${targetFormats.join(", ")}

For each format, adapt the content to fit the platform's best practices and character limits.

Return as JSON object with keys matching each format.
`.trim(),

  rewrite: (content: string, instruction: string) => `
Rewrite the following content with this instruction: ${instruction}

Content:
${content}

Return only the rewritten content, no explanations.
`.trim(),

  importBrand: (websiteContent: string) => `
Analyze this website content and extract brand information:

${websiteContent}

Extract and return as JSON:
{
  "toneOfVoice": "description of the brand's communication style",
  "targetAudience": "who they're speaking to",
  "valueProposition": "what makes them unique",
  "keyMessages": ["main points they communicate"],
  "suggestedColors": ["hex codes that match their brand"],
  "bannedWords": ["words or phrases to avoid based on their positioning"]
}
`.trim(),
};

function getCharLimit(platform: string): number {
  const limits: Record<string, number> = {
    twitter: 280,
    linkedin: 3000,
    instagram: 2200,
    threads: 500,
    facebook: 63206,
  };
  return limits[platform.toLowerCase()] || 280;
}
