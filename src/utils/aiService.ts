import { Learning } from '../types/learning';

export const aiService = {
  async getCareerAdvice(
    chatMessages: any[],
    chatInput: string,
    learnings: Learning[]
  ): Promise<string> {
    const learningsContext = learnings
      .map(l => `[${l.category}] ${l.title}: ${l.content}`)
      .join('\n\n');

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          ...chatMessages,
          {
            role: 'user',
            content: `You are a career coach helping an early-career professional. Here are their documented learnings so far:

${learningsContext}

Based on these learnings and your expertise, please help with: ${chatInput}

Provide practical, actionable advice that references their existing learnings when relevant.`
          }
        ]
      })
    });

    const data = await response.json();
    return data.content
      .map((item: any) => item.type === 'text' ? item.text : '')
      .join('\n');
  },

  async generateSummary(learnings: Learning[]): Promise<string> {
    const learningsContext = learnings
      .map(l => `[${l.category}] ${l.title}: ${l.content}${l.examples ? '\nExamples: ' + l.examples : ''}`)
      .join('\n\n');

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: `Analyze these professional learnings and provide:
1. Common themes across the learnings
2. Key areas of growth
3. Recommended focus areas for continued development
4. Potential interview talking points based on these experiences

Learnings:
${learningsContext}`
          }
        ]
      })
    });

    const data = await response.json();
    return data.content
      .map((item: any) => item.type === 'text' ? item.text : '')
      .join('\n');
  }
};
