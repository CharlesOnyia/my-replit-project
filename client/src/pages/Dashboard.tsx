import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from '../components/dashboard/Header';
import InsightCard from '../components/dashboard/InsightCard';
import RadarChart from '../components/dashboard/RadarChart';
import BarChart from '../components/dashboard/BarChart';
import WordCloud from '../components/dashboard/WordCloud';

const Dashboard = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const data = {
    labels: [
      "Sound quality without EQ",
      "Build quality and durability",
      "Comfort during long use",
      "Price and value",
      "Seller trust and fulfillment issues"
    ],
    values: [6, 4, 3, 3, 2]
  };

  const wordCloudData = [
    { text: "Bass", value: 60 },
    { text: "Treble", value: 50 },
    { text: "Plastic", value: 40 },
    { text: "Fit", value: 35 },
    { text: "Expensive", value: 30 },
    { text: "Delivery", value: 25 },
    { text: "Refund", value: 20 },
    { text: "Earcups", value: 18 },
    { text: "Cable", value: 15 },
    { text: "Warranty", value: 10 },
  ];

  // Calculate Insights
  const maxValue = Math.max(...data.values);
  const maxIndex = data.values.indexOf(maxValue);
  const maxLabel = data.labels[maxIndex];

  const minValue = Math.min(...data.values);
  const minIndex = data.values.indexOf(minValue);
  const minLabel = data.labels[minIndex];

  const average = (data.values.reduce((a, b) => a + b, 0) / data.values.length).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto" id="dashboard-content">
        <Header />

        {/* Insight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <InsightCard
            title="Top Concern"
            value={maxLabel}
            description={`Highest reported issue with score of ${maxValue}`}
            trend="up"
            delay={100}
          />
          <InsightCard
            title="Lowest Concern"
            value={minLabel}
            description={`Least reported issue with score of ${minValue}`}
            trend="down"
            delay={200}
          />
          <InsightCard
            title="Average Severity"
            value={average}
            description="Average pain point score across all categories"
            trend="neutral"
            delay={300}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div data-aos="fade-right" data-aos-delay="400" className="h-[400px]">
            <RadarChart labels={data.labels} values={data.values} />
          </div>
          <div data-aos="fade-left" data-aos-delay="500" className="h-[400px]">
             <BarChart labels={data.labels} values={data.values} />
          </div>
        </div>

        {/* Word Cloud */}
        <div className="grid grid-cols-1 gap-6 mb-8">
           <div data-aos="fade-up" data-aos-delay="600" className="h-[380px]">
              <WordCloud words={wordCloudData} />
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
