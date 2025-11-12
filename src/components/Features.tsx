import { CheckCircle, Chrome, Database, Lock, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Chrome,
    title: "Browser Extension",
    description: "Select text on any webpage and instantly analyze claims with our powerful browser extension.",
  },
  {
    icon: Zap,
    title: "AI-Powered Analysis",
    description: "Advanced language models extract factual claims and assess their veracity in real-time.",
  },
  {
    icon: Database,
    title: "Graph Database",
    description: "Neo4j-powered storage creates rich networks of claims, sources, and relationships.",
  },
  {
    icon: Globe,
    title: "Source Discovery",
    description: "Automated web crawling and search integration to trace claims to their origins.",
  },
  {
    icon: CheckCircle,
    title: "Confidence Scoring",
    description: "Explainable trust scores show exactly why each claim is rated verified, uncertain, or suspicious.",
  },
  {
    icon: Lock,
    title: "Blockchain Verified",
    description: "Optional immutable logging ensures provenance data remains tamper-proof and auditable.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Powerful Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A complete toolkit for fact-checking and source verification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-glow transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
