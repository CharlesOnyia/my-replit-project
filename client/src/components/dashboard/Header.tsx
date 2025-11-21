import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toPng } from 'html-to-image';
import { useToast } from "@/hooks/use-toast";

const Header: React.FC = () => {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    const element = document.getElementById('dashboard-content');
    if (element) {
      setIsDownloading(true);
      try {
        // Small delay to allow UI to update
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const dataUrl = await toPng(element, {
            cacheBust: true,
            backgroundColor: '#f8fafc',
            style: {
                transform: 'none' // Ensure no transforms interfere
            },
            filter: (node) => {
                // Exclude elements that might cause issues if needed
                return true; 
            }
        });
        
        const link = document.createElement('a');
        link.download = 'dashboard-insight.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
            title: "Success",
            description: "Dashboard downloaded successfully!",
        })
      } catch (error) {
          console.error("Export failed:", error);
          toast({
              title: "Error",
              description: "Failed to download dashboard. Try again.",
              variant: "destructive"
          })
      } finally {
          setIsDownloading(false);
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0" data-aos="fade-down">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Customer Insights</h1>
        <p className="text-muted-foreground mt-1">Real-time analysis of product feedback and pain points.</p>
      </div>
      <Button 
        onClick={handleDownload} 
        variant="outline" 
        className="shadow-sm hover:bg-gray-50" 
        data-testid="button-download"
        disabled={isDownloading}
      >
        {isDownloading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
            <Download className="w-4 h-4 mr-2" />
        )}
        {isDownloading ? 'Exporting...' : 'Export Dashboard'}
      </Button>
    </div>
  );
};

export default Header;
