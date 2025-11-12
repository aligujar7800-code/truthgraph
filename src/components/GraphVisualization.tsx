import { useRef, useEffect, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface GraphNode {
  id: string;
  name: string;
  type: "claim" | "source";
  status?: "verified" | "uncertain" | "suspicious";
  confidence?: number;
  val?: number;
}

interface GraphLink {
  source: string;
  target: string;
  value: number;
  confidence: number;
}

interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

interface GraphVisualizationProps {
  data?: GraphData;
  height?: number;
}

export const GraphVisualization = ({ data, height = 500 }: GraphVisualizationProps) => {
  const graphRef = useRef<any>();
  const [dimensions, setDimensions] = useState({ width: 800, height });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: height,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [height]);

  // Default mock data if none provided
  const defaultData: GraphData = {
    nodes: [
      {
        id: "claim1",
        name: "Renewable energy provides 30% of global electricity",
        type: "claim",
        status: "verified",
        confidence: 87,
        val: 15,
      },
      {
        id: "claim2",
        name: "Solar efficiency improved 50% in decade",
        type: "claim",
        status: "uncertain",
        confidence: 64,
        val: 12,
      },
      {
        id: "claim3",
        name: "Climate change accelerating",
        type: "claim",
        status: "verified",
        confidence: 92,
        val: 15,
      },
      {
        id: "source1",
        name: "International Energy Agency 2023",
        type: "source",
        val: 10,
      },
      {
        id: "source2",
        name: "UN Climate Data Portal",
        type: "source",
        val: 10,
      },
      {
        id: "source3",
        name: "Solar Energy Journal 2022",
        type: "source",
        val: 8,
      },
      {
        id: "source4",
        name: "IPCC Report 2023",
        type: "source",
        val: 12,
      },
      {
        id: "source5",
        name: "Nature Climate Research",
        type: "source",
        val: 10,
      },
    ],
    links: [
      { source: "claim1", target: "source1", value: 3, confidence: 87 },
      { source: "claim1", target: "source2", value: 3, confidence: 87 },
      { source: "claim2", target: "source3", value: 2, confidence: 64 },
      { source: "claim3", target: "source4", value: 4, confidence: 92 },
      { source: "claim3", target: "source5", value: 3, confidence: 92 },
      { source: "claim3", target: "source2", value: 2, confidence: 88 },
    ],
  };

  const graphData = data || defaultData;

  const getNodeColor = (node: GraphNode) => {
    if (node.type === "source") {
      return "hsl(195, 100%, 35%)"; // primary color
    }
    
    switch (node.status) {
      case "verified":
        return "hsl(145, 70%, 45%)"; // success color
      case "uncertain":
        return "hsl(40, 95%, 55%)"; // warning color
      case "suspicious":
        return "hsl(0, 85%, 60%)"; // destructive color
      default:
        return "hsl(215, 25%, 15%)"; // foreground color
    }
  };

  const getLinkColor = (link: GraphLink) => {
    const confidence = link.confidence || 50;
    if (confidence >= 80) return "hsl(145, 70%, 45%)"; // success
    if (confidence >= 60) return "hsl(40, 95%, 55%)"; // warning
    return "hsl(0, 85%, 60%)"; // destructive
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Trust Graph</CardTitle>
        <CardDescription>
          Interactive visualization of claims, sources, and their relationships
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div ref={containerRef} className="w-full rounded-lg border border-border overflow-hidden bg-card">
          <ForceGraph2D
            ref={graphRef}
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            nodeLabel={(node: any) => {
              const n = node as GraphNode;
              const label = `<div style="background: rgba(0,0,0,0.8); padding: 8px; border-radius: 6px; color: white; max-width: 200px;">
                <strong>${n.type === "claim" ? "Claim" : "Source"}:</strong><br/>
                ${n.name}
                ${n.confidence ? `<br/><strong>Confidence:</strong> ${n.confidence}%` : ""}
              </div>`;
              return label;
            }}
            nodeColor={getNodeColor}
            nodeRelSize={6}
            nodeCanvasObject={(node: any, ctx, globalScale) => {
              const n = node as GraphNode;
              const label = n.name;
              const fontSize = 12 / globalScale;
              ctx.font = `${fontSize}px Sans-Serif`;
              
              // Draw node circle
              ctx.fillStyle = getNodeColor(n);
              ctx.beginPath();
              ctx.arc(node.x!, node.y!, (n.val || 5), 0, 2 * Math.PI, false);
              ctx.fill();
              
              // Draw border for claims
              if (n.type === "claim") {
                ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
                ctx.lineWidth = 2 / globalScale;
                ctx.stroke();
              }
              
              // Draw label
              if (globalScale > 1.5) {
                const maxLength = 30;
                const truncated = label.length > maxLength ? label.substring(0, maxLength) + "..." : label;
                const textWidth = ctx.measureText(truncated).width;
                ctx.fillStyle = "hsl(215, 25%, 15%)";
                ctx.fillText(truncated, node.x! - textWidth / 2, node.y! + (n.val || 5) + fontSize + 2);
              }
            }}
            linkLabel={(link: any) => {
              const l = link as GraphLink;
              return `Confidence: ${l.confidence}%`;
            }}
            linkColor={getLinkColor}
            linkWidth={(link: any) => {
              const l = link as GraphLink;
              return l.value || 1;
            }}
            linkDirectionalParticles={2}
            linkDirectionalParticleWidth={(link: any) => {
              const l = link as GraphLink;
              return l.value || 1;
            }}
            linkDirectionalParticleSpeed={0.005}
            backgroundColor="hsl(210, 20%, 98%)"
            cooldownTicks={100}
            onEngineStop={() => {
              if (graphRef.current) {
                graphRef.current.zoomToFit(400, 50);
              }
            }}
          />
        </div>
        
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(145, 70%, 45%)" }}></div>
            <span className="text-muted-foreground">Verified Claim</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(40, 95%, 55%)" }}></div>
            <span className="text-muted-foreground">Uncertain Claim</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(0, 85%, 60%)" }}></div>
            <span className="text-muted-foreground">Suspicious Claim</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "hsl(195, 100%, 35%)" }}></div>
            <span className="text-muted-foreground">Source</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
