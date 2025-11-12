import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ClaimAnalysis {
  claims: Array<{
    text: string;
    confidence: number;
    status: 'verified' | 'uncertain' | 'suspicious';
    sources: Array<{
      name: string;
      url?: string;
      relevance: number;
    }>;
    reasoning: string;
  }>;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text } = await req.json();
    
    if (!text || typeof text !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Text is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analyzing text:', text.substring(0, 100));

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are an expert fact-checker and source analyst. Extract factual claims from text and assess their veracity.
            
For each claim:
1. Identify the specific factual assertion
2. Assign a confidence score (0-100) based on available evidence
3. Classify as verified (>80), uncertain (40-80), or suspicious (<40)
4. List relevant authoritative sources that could verify or refute the claim
5. Provide brief reasoning for your assessment

Be precise and objective. Focus on verifiable facts, not opinions.`
          },
          {
            role: 'user',
            content: text
          }
        ],
        tools: [
          {
            type: 'function',
            function: {
              name: 'analyze_claims',
              description: 'Extract and analyze factual claims from the provided text',
              parameters: {
                type: 'object',
                properties: {
                  claims: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        text: { 
                          type: 'string',
                          description: 'The exact factual claim extracted from the text'
                        },
                        confidence: { 
                          type: 'number',
                          description: 'Confidence score from 0-100'
                        },
                        status: { 
                          type: 'string',
                          enum: ['verified', 'uncertain', 'suspicious'],
                          description: 'Verification status based on confidence'
                        },
                        sources: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              name: { type: 'string', description: 'Source name or organization' },
                              url: { type: 'string', description: 'Optional URL to the source' },
                              relevance: { type: 'number', description: 'Relevance score 0-100' }
                            },
                            required: ['name', 'relevance']
                          }
                        },
                        reasoning: { 
                          type: 'string',
                          description: 'Brief explanation of the assessment'
                        }
                      },
                      required: ['text', 'confidence', 'status', 'sources', 'reasoning']
                    }
                  }
                },
                required: ['claims']
              }
            }
          }
        ],
        tool_choice: { type: 'function', function: { name: 'analyze_claims' } }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits depleted. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: 'Failed to analyze text' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    console.log('AI Response received:', JSON.stringify(data).substring(0, 200));

    // Extract the tool call result
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall || !toolCall.function?.arguments) {
      console.error('No tool call found in response');
      return new Response(
        JSON.stringify({ error: 'Invalid AI response format' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const analysis: ClaimAnalysis = JSON.parse(toolCall.function.arguments);
    console.log('Successfully analyzed', analysis.claims.length, 'claims');

    return new Response(
      JSON.stringify(analysis),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in analyze-claims function:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
