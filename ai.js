// Feedback - AI Integration
// Using IBM Granite via NVIDIA NIM (free credits on signup)

const AI = {
  API_KEY_STORAGE: 'feedback_nvidia_api_key',
  API_ENDPOINT: 'https://integrate.api.nvidia.com/v1/chat/completions',
  MODEL: 'ibm/granite-3.3-8b-instruct', // IBM Granite - 8B params, 128K context
  DEFAULT_KEY: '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',

  getApiKey() {
    return localStorage.getItem(this.API_KEY_STORAGE) || this.DEFAULT_KEY;
  },

  setApiKey(key) {
    localStorage.setItem(this.API_KEY_STORAGE, key);
  },

  clearApiKey() {
    localStorage.removeItem(this.API_KEY_STORAGE);
  },

  hasApiKey() {
    return true; // Always has key due to default
  },

  buildPrompt(data) {
    const { candidateName, team, experienceLevel, stage, selectedTags, rawNotes } = data;

    const tagList = selectedTags.length > 0
      ? selectedTags.map(t => `- ${t}`).join('\n')
      : 'No specific tags selected';

    return `You are an expert HR professional at IBM. Generate a rejection email that is direct, concise, and constructive.

LEGAL RULES (MUST FOLLOW):
- NEVER use discriminatory language (age, gender, race, family status, disability, religion, national origin)
- NEVER say "overqualified"
- NEVER reference other candidates in ANY way. This includes:
  × "other candidates were a better fit"
  × "we extended an offer to another candidate"
  × "other candidates' skills were a more exact fit"
  × Any variation implying comparison to others
- NEVER mention "culture fit"
- Focus ONLY on this candidate's demonstrated skills during their process

CONTEXT:
- Candidate: ${candidateName || '[Candidate]'}
- IBM Team: ${team}
- Level: ${experienceLevel}
- Stage: ${stage}

FEEDBACK SIGNALS:
${tagList}

INTERVIEWER NOTES:
${rawNotes || 'None.'}

FORMAT REQUIREMENTS:
1. Opening (1-2 sentences): Thank them briefly, then state clearly they will not be moving forward
2. Feedback (2-3 bullets): Brief, actionable points about skills they can develop
3. Closing (1 sentence): Encourage future applications. NO mention of other candidates, NO explanations about the decision.

TONE:
- Direct yet warm, not verbose or overly apologetic
- Frame feedback as areas for growth, not deficiencies
- Keep total length to 80-120 words

Write only the email body. Start with "Dear ${candidateName || '[Candidate]'},"`;
  },

  async generateFeedback(data) {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new Error('API key not found');
    }

    const prompt = this.buildPrompt(data);

    // Use local proxy to bypass CORS (NVIDIA doesn't support browser CORS)
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        apiKey: apiKey, // Proxy will use this for auth
        model: this.MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are an expert HR professional who writes clear, constructive, and legally-safe candidate feedback. You are compassionate but direct.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const error = await response.json();
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your NVIDIA API key.');
      }
      throw new Error(error.error?.message || 'Failed to generate feedback');
    }

    const result = await response.json();
    return result.choices[0].message.content.trim();
  }
};

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AI;
}
