import React from 'react';
import Plot from 'react-plotly.js';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RadarChartProps {
  labels: string[];
  values: number[];
}

const RadarChart: React.FC<RadarChartProps> = ({ labels, values }) => {
  return (
    <Card className="h-full border-none shadow-sm bg-white/50 backdrop-blur-sm" data-testid="card-radar">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-gray-700">Pain Point Analysis</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="w-full h-[350px]">
          <Plot
            data={[
              {
                type: 'scatterpolar',
                r: values,
                theta: labels,
                fill: 'toself',
                name: 'Pain Points',
                line: {
                  color: '#2563eb'
                },
                fillcolor: 'rgba(37, 99, 235, 0.2)'
              },
            ]}
            layout={{
              polar: {
                radialaxis: {
                  visible: true,
                  range: [0, Math.max(...values) + 1],
                  gridcolor: '#e5e7eb',
                  linecolor: '#e5e7eb',
                  tickfont: { color: '#9ca3af' }
                },
                angularaxis: {
                  tickfont: { color: '#4b5563', size: 10 },
                  gridcolor: '#e5e7eb',
                  linecolor: '#e5e7eb'
                }
              },
              showlegend: false,
              margin: { t: 40, b: 40, l: 40, r: 40 },
              paper_bgcolor: 'rgba(0,0,0,0)',
              plot_bgcolor: 'rgba(0,0,0,0)',
              font: { family: 'Inter, sans-serif' },
              autosize: true,
            }}
            useResizeHandler={true}
            style={{ width: '100%', height: '100%' }}
            config={{ displayModeBar: false }}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default RadarChart;
