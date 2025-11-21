import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import cloud from 'd3-cloud';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WordCloudProps {
  words: { text: string; value: number }[];
}

const WordCloud: React.FC<WordCloudProps> = ({ words }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 300;

    // Clear previous svg content
    d3.select(svgRef.current).selectAll("*").remove();

    const layout = cloud()
      .size([width, height])
      .words(words.map((d) => ({ text: d.text, size: 10 + d.value * 5 })))
      .padding(5)
      .rotate(() => (~~(Math.random() * 6) - 3) * 30)
      .font("Inter")
      .fontSize((d) => d.size as number)
      .on("end", draw);

    layout.start();

    function draw(words: any[]) {
      const svg = d3.select(svgRef.current)
        .attr("width", width)
        .attr("height", height)
        .append("g")
        .attr("transform", "translate(" + width / 2 + "," + height / 2 + ")");

      svg.selectAll("text")
        .data(words)
        .enter().append("text")
        .style("font-size", (d: any) => d.size + "px")
        .style("font-family", "Inter")
        .style("fill", (_d, i) => {
          // A nice palette of blues and grays
          const colors = ["#2563eb", "#4b5563", "#64748b", "#0f172a", "#3b82f6"];
          return colors[i % colors.length];
        })
        .attr("text-anchor", "middle")
        .attr("transform", (d: any) => "translate(" + [d.x, d.y] + ")rotate(" + d.rotate + ")")
        .text((d: any) => d.text)
        .style("opacity", 0)
        .transition()
        .duration(1000)
        .style("opacity", 1);
    }
  }, [words]);

  return (
    <Card className="h-full border-none shadow-sm bg-white/50 backdrop-blur-sm" data-testid="card-wordcloud">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-gray-700">Key Topics</CardTitle>
      </CardHeader>
      <CardContent>
        <div ref={containerRef} className="w-full h-[300px] flex items-center justify-center overflow-hidden">
          <svg ref={svgRef}></svg>
        </div>
      </CardContent>
    </Card>
  );
};

export default WordCloud;
