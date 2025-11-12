import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GraphVisualization } from "@/components/GraphVisualization";
import { CheckCircle, AlertTriangle, XCircle, Network, ExternalLink, Loader2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Claim {
  text: string;
  confidence: number;
  status: 'verified' | 'uncertain' | 'suspicious';
  sources: Array<{
    name: string;
    url?: string;
    relevance: number;
  }>;
  reasoning: string;
}

const Demo = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [inputText, setInputText] = useState("Renewable energy sources now provide more than 30% of global electricity generation. Studies show that solar panel efficiency has improved by 50% over the last decade.");
  const [claims, setClaims] = useState<Claim[]>([]);

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter some text to analyze');
      return;
    }

    setAnalyzing(true);
    setShowResults(false);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-claims', {
        body: { text: inputText }
      });

      if (error) {
        console.error('Error calling function:', error);
        if (error.message?.includes('429')) {
          toast.error('Rate limit exceeded. Please try again in a moment.');
        } else if (error.message?.includes('402')) {
          toast.error('AI credits depleted. Please add credits to continue.');
        } else {
          toast.error('Failed to analyze text. Please try again.');
        }
        return;
      }

      if (!data?.claims || data.claims.length === 0) {
        toast.info('No factual claims detected in the text');
        return;
      }

      console.log('Analysis results:', data);
      setClaims(data.claims);
      setShowResults(true);
      toast.success(`Successfully analyzed ${data.claims.length} claims`);
      
    } catch (err) {
      console.error('Error analyzing text:', err);
      toast.error('An unexpected error occurred');
    } finally {
      setAnalyzing(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="w-5 h-5 text-success" />;
      case "uncertain":
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "suspicious":
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (claim: Claim) => {
    const statusConfig = {
      verified: { className: "bg-success text-success-foreground", label: "Verified" },
      uncertain: { className: "bg-warning text-warning-foreground", label: "Uncertain" },
      suspicious: { className: "bg-destructive text-destructive-foreground", label: "Suspicious" }
    };
    
    const config = statusConfig[claim.status];
    return (
      <Badge className={config.className}>
        {config.label} - {claim.confidence}% confidence
      </Badge>
    );
  };

  // Generate graph data from claims
  const generateGraphData = () => {
    if (claims.length === 0) return undefined;

    const nodes: any[] = [];
    const links: any[] = [];

    claims.forEach((claim, index) => {
      const claimId = `claim${index}`;
      nodes.push({
        id: claimId,
        name: claim.text,
        type: "claim",
        status: claim.status,
        confidence: claim.confidence,
        val: 15,
      });

      claim.sources.forEach((source, sourceIndex) => {
        const sourceId = `source${index}-${sourceIndex}`;
        nodes.push({
          id: sourceId,
          name: source.name,
          type: "source",
          val: 10,
        });

        links.push({
          source: claimId,
          target: sourceId,
          value: Math.floor(source.relevance / 30) + 1,
          confidence: claim.confidence,
        });
      });
    });

    return { nodes, links };
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">
            Try TruthGraph
          </h1>
          <p className="text-muted-foreground">Analyze claims and explore source relationships</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Submit Text for Analysis</CardTitle>
              <CardDescription>Enter any text containing factual claims</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste text here to analyze claims..."
                className="min-h-[200px]"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <Button 
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
              >
                {analyzing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {analyzing ? "Analyzing..." : "Analyze Claims"}
              </Button>
            </CardContent>
          </Card>

          {showResults && claims.length > 0 && (
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>Extracted claims and confidence scores</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {claims.map((claim, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border ${
                      claim.status === 'verified' ? 'border-success/30 bg-success/5' :
                      claim.status === 'uncertain' ? 'border-warning/30 bg-warning/5' :
                      'border-destructive/30 bg-destructive/5'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      {getStatusIcon(claim.status)}
                      <div className="flex-1">
                        <p className="font-medium mb-2">"{claim.text}"</p>
                        {getStatusBadge(claim)}
                        {claim.reasoning && (
                          <p className="text-sm text-muted-foreground mt-2 italic">
                            {claim.reasoning}
                          </p>
                        )}
                        {claim.sources.length > 0 && (
                          <div className="space-y-1 text-sm mt-3">
                            <p className="font-medium text-muted-foreground">Sources:</p>
                            {claim.sources.map((source, sourceIndex) => (
                              <div key={sourceIndex} className="flex items-center gap-1">
                                {source.url ? (
                                  <a 
                                    href={source.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 text-primary hover:underline"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    {source.name}
                                  </a>
                                ) : (
                                  <span className="text-muted-foreground">{source.name}</span>
                                )}
                                <span className="text-xs text-muted-foreground">
                                  (relevance: {source.relevance}%)
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {showResults && claims.length > 0 && (
          <div className="max-w-6xl mx-auto mt-8">
            <GraphVisualization 
              height={500}
              data={generateGraphData()}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Demo;
