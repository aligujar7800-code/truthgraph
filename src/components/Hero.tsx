import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { Shield, Network, TrendingUp } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-subtle py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iaHNsKDE5NSwgMTAwJSwgMzUlKSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-8 border border-accent/20">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Trust Through Transparency</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
            Verify Facts.<br />Trace Sources.<br />Trust Evidence.
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            TruthGraph uses advanced AI to detect factual claims, trace their origins, 
            and build interactive trust graphs that reveal the full story behind every statement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow text-lg px-8">
              <Link to="/demo">Try Demo</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-glow transition-shadow">
              <Network className="w-10 h-10 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Source Tracing</h3>
              <p className="text-muted-foreground text-sm">
                Automatically discover and verify original sources for every claim
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-glow transition-shadow">
              <Shield className="w-10 h-10 text-success mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Trust Scores</h3>
              <p className="text-muted-foreground text-sm">
                AI-powered confidence ratings with explainable reasoning
              </p>
            </div>
            
            <div className="p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-glow transition-shadow">
              <TrendingUp className="w-10 h-10 text-accent mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Visual Graphs</h3>
              <p className="text-muted-foreground text-sm">
                Interactive provenance graphs reveal relationships and evidence
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
