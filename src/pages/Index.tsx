import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ReceiptForm } from "@/components/ReceiptForm";
import { ReceiptPreview } from "@/components/ReceiptPreview";
import { Image } from "lucide-react";
import { toast } from "sonner";
import html2canvas from "html2canvas";

const Index = () => {
  const [formData, setFormData] = useState({
    receiptNo: "",
    date: new Date().toISOString().split('T')[0],
    receivedFrom: "",
    std: "",
    amountRs: "",
    amountWords: "",
    paymentMode: "cash" as "cash" | "cheque",
    chequeNo: "",
    paymentDate: new Date().toISOString().split('T')[0],
  });

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDownload = async () => {
    const element = document.getElementById("receipt-preview-wrapper");
    if (!element) {
      toast.error("Receipt preview not found");
      return;
    }

    try {
      toast.info("Generating image... Please wait...");
      
      // Wait for fonts to load
      await document.fonts.ready;
      
      // Wait a moment for any animations or rendering to complete
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Capture the element as canvas with high quality
      const canvas = await html2canvas(element, {
        scale: 3, // High resolution for better quality
        useCORS: true,
        allowTaint: false,
        backgroundColor: null, // Transparent background to preserve gradients
        logging: false,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
        onclone: (clonedDoc) => {
          // Get the cloned wrapper and receipt
          const clonedWrapper = clonedDoc.getElementById('receipt-preview-wrapper');
          const clonedElement = clonedDoc.getElementById('receipt-preview');
          
          // Ensure all elements are visible and properly styled
          if (clonedWrapper) {
            clonedWrapper.style.display = 'block';
            clonedWrapper.style.visibility = 'visible';
            clonedWrapper.style.position = 'relative';
            clonedWrapper.style.transform = 'none';
            clonedWrapper.style.opacity = '1';
            clonedWrapper.style.margin = '0';
            clonedWrapper.style.boxShadow = 'none';
            clonedWrapper.style.border = 'none';
            clonedWrapper.style.outline = 'none';
          }
          
          if (clonedElement) {
            clonedElement.style.boxShadow = 'none';
            clonedElement.style.border = 'none';
            clonedElement.style.outline = 'none';
            clonedElement.style.display = 'block';
            clonedElement.style.visibility = 'visible';
            clonedElement.style.position = 'relative';
            clonedElement.style.transform = 'none';
            clonedElement.style.opacity = '1';
            clonedElement.style.margin = '0';
            // Remove any shadow classes
            clonedElement.classList.remove('shadow-lg', 'shadow-md', 'shadow');
          }
          
          // Remove shadows from all child elements but preserve design borders
          const allElements = clonedDoc.querySelectorAll('#receipt-preview-wrapper *');
          allElements.forEach((el: Element) => {
            const htmlEl = el as HTMLElement;
            if (htmlEl && htmlEl.style) {
              // Only remove box-shadow, preserve border-b-2 and other design borders
              htmlEl.style.boxShadow = 'none';
              htmlEl.style.outline = 'none';
            }
          });
          
          // Remove shadow from parent elements
          let parent = clonedWrapper?.parentElement;
          while (parent && parent !== clonedDoc.body) {
            if (parent.style) {
              parent.style.boxShadow = 'none';
              parent.style.border = 'none';
              parent.style.outline = 'none';
            }
            if (parent.classList) {
              parent.classList.remove('shadow-2xl', 'shadow-lg', 'shadow-md', 'shadow');
            }
            parent = parent.parentElement;
          }
        }
      });
      
      // Convert canvas to image and download
      const imageData = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `fee-receipt-${formData.receiptNo || 'receipt'}.png`;
      link.href = imageData;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success("Image downloaded successfully!");
    } catch (error) {
      console.error("Image generation error:", error);
      toast.error("Failed to generate image. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Print styles */}
      <style>{`
        @media print {
          @page {
            size: A5 portrait;
            margin: 0;
            padding: 0;
          }
          
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: white !important;
            overflow: visible !important;
          }
          
          /* Hide form and buttons, but keep receipt visible */
          .container > div:first-child,
          .container > .grid > div:first-child,
          button,
          .flex.gap-3 {
            display: none !important;
            visibility: hidden !important;
          }
          
          /* Show receipt container */
          .shadow-2xl,
          .flex.justify-center {
            display: block !important;
            visibility: visible !important;
            position: static !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Show only the receipt preview */
          #receipt-preview {
            position: relative !important;
            top: auto !important;
            left: auto !important;
            transform: none !important;
            width: 148mm !important;
            min-height: 210mm !important;
            height: auto !important;
            margin: 0 auto !important;
            padding: 8mm 10mm !important;
            box-shadow: none !important;
            border: 4px solid !important;
            border-image: linear-gradient(135deg, hsl(var(--receipt-primary)), hsl(var(--receipt-secondary)), hsl(var(--receipt-accent))) 1 !important;
            page-break-after: always !important;
            page-break-inside: avoid !important;
            overflow: visible !important;
            background: hsl(var(--receipt-bg)) !important;
            box-sizing: border-box !important;
            visibility: visible !important;
            display: block !important;
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
          }
          
          /* Ensure all receipt content is visible */
          #receipt-preview,
          #receipt-preview * {
            visibility: visible !important;
            display: inherit !important;
            color: inherit !important;
            background: inherit !important;
            border-color: inherit !important;
          }
          
          /* Fix for nested elements */
          #receipt-preview div,
          #receipt-preview span,
          #receipt-preview p,
          #receipt-preview h1,
          #receipt-preview h2 {
            display: block !important;
            visibility: visible !important;
          }
          
          #receipt-preview span {
            display: inline !important;
          }
        }
      `}</style>

      <div className="container mx-auto py-8 px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-primary mb-2">Fee Receipt Generator</h1>
          <p className="text-muted-foreground">Create professional fee receipts instantly</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Form Section */}
          <div className="space-y-4">
            <ReceiptForm formData={formData} onFormChange={handleFormChange} />
            
            <div className="flex gap-3 print:hidden">
              <Button onClick={handleDownload} variant="secondary" className="flex-1">
                <Image className="mr-2 h-4 w-4" />
                Download Image
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          <div className="flex justify-center">
            <div className="shadow-2xl">
              <ReceiptPreview formData={formData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
