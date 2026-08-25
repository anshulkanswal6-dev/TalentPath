export interface AIProvider {
  /**
   * Extract skills, experience, and metadata from a resume text.
   */
  parseResume(text: string): Promise<any>;
  
  /**
   * Given a job description and a candidate's resume/profile, 
   * generate a match score (0-100) and an explanation.
   */
  evaluateFit(jobDetails: any, candidateProfile: any): Promise<{ score: number, reasoning: string }>;
  
  /**
   * Generate outreach email templates.
   */
  generateOutreach(jobDetails: any, candidateProfile: any, tone: string): Promise<string>;
  
  /**
   * General chat completion for the copilot.
   */
  chat(messages: { role: string, content: string }[]): Promise<string>;
}

export class MockAIProvider implements AIProvider {
  async parseResume(text: string) {
    // In a real app, this would call OpenAI/Anthropic
    return {
      skills: ['Python', 'PostgreSQL', 'React'],
      experience: 5,
      currentRole: 'Software Engineer',
    };
  }

  async evaluateFit(jobDetails: any, candidateProfile: any) {
    return {
      score: 85,
      reasoning: 'Candidate has strong Python experience but lacks AWS exposure.',
    };
  }

  async generateOutreach(jobDetails: any, candidateProfile: any, tone: string) {
    return `Hi ${candidateProfile.firstName || 'there'},\n\nI saw your profile and was impressed by your work. We are looking for a ${jobDetails.title} and I think you'd be a great fit.\n\nBest,\nRecruiter`;
  }

  async chat(messages: { role: string, content: string }[]) {
    return "This is a simulated AI response. In a production environment, this would connect to an LLM provider.";
  }
}

// Factory
export function getAIProvider(): AIProvider {
  // In a real app, check env vars to return OpenAIProvider, AnthropicProvider, etc.
  return new MockAIProvider();
}
