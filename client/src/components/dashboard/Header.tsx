import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import html2canvas from 'html2canvas';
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
        
        const canvas = await html2canvas(element, {
            backgroundColor: '#f8fafc',
            scale: 2,
            useCORS: true, // Handle cross-origin images/fonts
            logging: false, // Reduce noise
            allowTaint: true,
            foreignObjectRendering: false, // Disable this as it can be unstable
            onclone: (clonedDoc) => {
                // Ensure the cloned document has the same computed styles if needed
                const clonedElement = clonedDoc.getElementById('dashboard-content');
                if (clonedElement) {
                    // Reset transforms
                    clonedElement.style.transform = 'none'; 
                    
                    // Remove backdrop-blur filters as they crash html2canvas often
                    const elementsWithBackdrop = clonedElement.querySelectorAll('[class*="backdrop-blur"]');
                    elementsWithBackdrop.forEach((el) => {
                        if (el instanceof HTMLElement) {
                            el.style.backdropFilter = 'none';
                            el.style.background = 'rgba(255, 255, 255, 0.9)'; // Fallback solid color
                        }
                    });
                }
            }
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
          console.error("Export failed:", error);
          toast({
              title: "Error",
              description: "Failed to download dashboard. See console for details.",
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
