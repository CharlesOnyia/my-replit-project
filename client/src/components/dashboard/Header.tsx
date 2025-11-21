import React from 'react';
import { Download } from 'lucide-react';
import { Button } from "@/components/ui/button";
import html2canvas from 'html2canvas';
import { useToast } from "@/hooks/use-toast";

const Header: React.FC = () => {
  const { toast } = useToast();

  const handleDownload = async () => {
    const element = document.getElementById('dashboard-content');
    if (element) {
      try {
        const canvas = await html2canvas(element, {
            backgroundColor: '#f8fafc', // Ensure background color is captured
            scale: 2, // Higher resolution
        });
        const data = canvas.toDataURL('image/png');
        const link = document.createElement('a');

        if (typeof link.download === 'string') {
          link.href = data;
          link.download = 'dashboard-insight.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          toast({
              title: "Success",
              description: "Dashboard downloaded successfully!",
          })
        } else {
          window.open(data);
        }
      } catch (error) {
          toast({
              title: "Error",
              description: "Failed to download dashboard.",
              variant: "destructive"
          })
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0" data-aos="fade-down">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Customer Insights</h1>
        <p className="text-muted-foreground mt-1">Real-time analysis of product feedback and pain points.</p>
      </div>
      <Button onClick={handleDownload} variant="outline" className="shadow-sm hover:bg-gray-50" data-testid="button-download">
        <Download className="w-4 h-4 mr-2" />
        Export Dashboard
      </Button>
    </div>
  );
};

export default Header;
