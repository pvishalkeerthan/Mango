import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateSummary(transcript, prompt, conversationHistory = []) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Enhanced universal context that works for any content type
    let contextPrompt = `You are an expert AI content analyzer. Analyze the following content and respond according to the user's instructions.

CONTENT TO ANALYZE:
${transcript}

ANALYSIS INSTRUCTIONS:
Before responding, first identify what type of content this is (meeting transcript, document, code, research paper, etc.), then adapt your analysis style accordingly while following the specific user instructions.

`;
    
    if (conversationHistory.length > 0) {
      contextPrompt += "PREVIOUS CONVERSATION CONTEXT:\n";
      conversationHistory.forEach((item, index) => {
        contextPrompt += `Request ${index + 1}: ${item.prompt}\nResponse ${index + 1}: ${item.response}\n\n`;
      });
    }
    
    contextPrompt += `CURRENT REQUEST: ${prompt}

Please provide a comprehensive, well-structured response that adapts to the content type while fulfilling the specific request above.`;

    const result = await model.generateContent(contextPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to generate summary');
  }
}

// Enhanced semantic cache matching
export function findCachedResponse(summaryHistory, prompt) {
  // Normalize prompt for better matching
  const normalizedPrompt = prompt.toLowerCase().trim();
  
  // Direct match first
  let match = summaryHistory.find(item => 
    item.prompt.toLowerCase().trim() === normalizedPrompt
  );
  
  if (match) return match;
  
  // Semantic matching for similar requests
  const semanticGroups = {
    summary: ['summary', 'overview', 'digest', 'brief', 'recap', 'synopsis'],
    detailed: ['detailed', 'comprehensive', 'thorough', 'complete', 'full analysis', 'in-depth'],
    insights: ['insights', 'key points', 'highlights', 'important', 'main points', 'takeaways'],
    action: ['action', 'tasks', 'todo', 'next steps', 'follow-up', 'recommendations'],
    executive: ['executive', 'leadership', 'high-level', 'strategic', 'management', 'decision']
  };
  
  // Find semantic matches
  for (const [category, keywords] of Object.entries(semanticGroups)) {
    const promptMatches = keywords.some(keyword => normalizedPrompt.includes(keyword));
    if (promptMatches) {
      match = summaryHistory.find(item => 
        keywords.some(keyword => item.prompt.toLowerCase().includes(keyword))
      );
      if (match) return match;
    }
  }
  
  return null;
}

// Template matching for cache optimization
export function getTemplateId(prompt) {
  const normalizedPrompt = prompt.toLowerCase().trim();
  
  if (normalizedPrompt.includes('concise') || normalizedPrompt.includes('brief') || normalizedPrompt.includes('quick')) {
    return 'smart_summary';
  }
  
  if (normalizedPrompt.includes('insights') || normalizedPrompt.includes('key') || normalizedPrompt.includes('important')) {
    return 'key_insights';
  }
  
  if (normalizedPrompt.includes('comprehensive') || normalizedPrompt.includes('detailed') || normalizedPrompt.includes('thorough')) {
    return 'comprehensive';
  }
  
  return 'custom';
}