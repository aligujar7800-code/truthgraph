import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraphVisualization } from "@/components/GraphVisualization";
import { CheckCircle, AlertTriangle, XCircle, Network } from "lucide-react";

const mockClaims = [
  {
    id: 1,
    text: "Climate change is causing sea levels to rise at an unprecedented rate",
    status: "verified",
    confidence: 92,
    sources: 5,
    date: "2024-03-15",
  },
  {
    id: 2,
    text: "Electric vehicles produce zero emissions",
    status: "uncertain",
    confidence: 65,
    sources: 3,
    date: "2024-03-14",
  },
  {
    id: 3,
    text: "Coffee consumption prevents all forms of cancer",
    status: "suspicious",
    confidence: 23,
    sources: 1,
    date: "2024-03-13",
  },
];

const Dashboard = () => {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-success text-success-foreground">Verified</Badge>;
      case "uncertain":
        return <Badge className="bg-warning text-warning-foreground">Uncertain</Badge>;
      case "suspicious":
        return <Badge className="bg-destructive text-destructive-foreground">Suspicious</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground">Review and manage your analyzed claims</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-card border-success/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Verified Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-success" />
                <span className="text-3xl font-bold">24</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-warning/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Uncertain Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-8 h-8 text-warning" />
                <span className="text-3xl font-bold">12</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-destructive/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Suspicious Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <XCircle className="w-8 h-8 text-destructive" />
                <span className="text-3xl font-bold">7</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <GraphVisualization height={600} />
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Recent Claims</CardTitle>
            <CardDescription>Your latest fact-check analyses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getStatusIcon(claim.status)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <p className="font-medium">{claim.text}</p>
                        {getStatusBadge(claim.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Confidence: {claim.confidence}%</span>
                        <span className="flex items-center gap-1">
                          <Network className="w-4 h-4" />
                          {claim.sources} sources
                        </span>
                        <span>{claim.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
