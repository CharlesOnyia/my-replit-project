import React from 'react';
import Plot from 'react-plotly.js';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BarChartProps {
  labels: string[];
  values: number[];
}

const BarChart: React.FC<BarChartProps> = ({ labels, values }) => {
  return (
    <Card className="h-full border-none shadow-sm bg-white/50 backdrop-blur-sm" data-testid="card-bar">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-gray-700">Feedback Frequency</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="w-full h-[350px]">
          <Plot
            data={[
              {
                x: labels,
                y: values,
                type: 'bar',
                marker: {
                  color: values.map(v => {
                     // Gradient-like effect based on value
                     const opacity = 0.4 + (v / Math.max(...values)) * 0.6;
                     return `rgba(37, 99, 235, ${opacity})`;
                  }),
                  line: {
                      color: '#2563eb',
                      width: 1
                  }
                },
              },
            ]}
            layout={{
              xaxis: {
                tickfont: { color: '#4b5563', size: 10 },
                gridcolor: 'rgba(0,0,0,0)',
                automargin: true,
              },
              yaxis: {
                gridcolor: '#f3f4f6',
                tickfont: { color: '#9ca3af' }
              },
              margin: { t: 20, b: 80, l: 40, r: 20 },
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

export default BarChart;
