interface ReceiptPreviewProps {
  formData: {
    receiptNo: string;
    date: string;
    receivedFrom: string;
    std: string;
    amountRs: string;
    amountWords: string;
    paymentMode: "cash" | "cheque";
    chequeNo: string;
    paymentDate: string;
  };
}

export const ReceiptPreview = ({ formData }: ReceiptPreviewProps) => {
  const formatDate = (dateString: string) => {
    if (!dateString || dateString === '') return "";
    try {
      // Handle YYYY-MM-DD format directly to avoid timezone issues
      if (dateString.includes('-')) {
        const [year, month, day] = dateString.split('-');
        if (year && month && day) {
          return `${day}/${month}/${year}`;
        }
      }
      // Fallback to Date parsing for other formats
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "";
      return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return "";
    }
  };

  return (
    <div 
      id="receipt-preview-wrapper"
      style={{
        width: "148mm",
        minHeight: "210mm",
        padding: "4px",
        background: "linear-gradient(135deg, hsl(210, 100%, 45%), hsl(280, 85%, 55%), hsl(340, 95%, 50%))",
        boxSizing: "border-box",
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
        colorAdjust: "exact",
        boxShadow: "none",
        border: "none",
        outline: "none",
        margin: "0",
        position: "relative",
        display: "block"
      }}>
      <div 
        id="receipt-preview" 
        className="relative pt-8 pb-10 px-12 overflow-hidden print:overflow-visible" 
        style={{ 
          width: "100%", 
          minHeight: "calc(210mm - 8px)",
          backgroundColor: "hsl(45, 100%, 96%)",
          boxSizing: "border-box",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
          colorAdjust: "exact",
          boxShadow: "none",
          border: "none",
          outline: "none",
          margin: "0",
          position: "relative",
          display: "block",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "14px",
          lineHeight: "1.5"
        }}>
      {/* Creative SSI Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none" 
           style={{ 
             fontSize: '180px',
             fontWeight: 'bold',
             color: 'hsl(210, 100%, 45%)',
             transform: 'rotate(-45deg)',
             letterSpacing: '20px'
           }}>
        SSI
      </div>
      
      {/* Header */}
      <div className="relative flex items-center justify-center gap-6 mb-8">
        {/* Professional SSI Symbol - Yellow Circle with SSI Text */}
        <div className="flex items-center justify-center rounded-full" style={{ 
          width: '80px',
          height: '80px',
          backgroundColor: '#FFD700',
          border: '2px solid #000000',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0',
          margin: '0',
          position: 'relative'
        }}>
          <span style={{
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000',
            fontSize: '28px',
            fontWeight: 900,
            letterSpacing: '4px',
            lineHeight: '1',
            display: 'block',
            margin: '0',
            padding: '0',
            textAlign: 'center',
            verticalAlign: 'middle',
            transform: 'translateY(1px)'
          }}>SSI</span>
        </div>
        
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold mb-2" style={{ 
            fontFamily: 'Arial, Helvetica, sans-serif', 
            letterSpacing: '1px',
            color: '#000000',
            lineHeight: '1.3',
            fontWeight: 700
          }}>
            SHARDA SCIENCE INSTITUTE
          </h1>
          <p className="text-xs font-semibold" style={{ 
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: 'hsl(210, 100%, 45%)',
            letterSpacing: '0.5px',
            marginTop: '4px'
          }}>
            "WE SHAPE CAREER"
          </p>
        </div>
      </div>

      {/* FEE RECEIPT Box - Positioned Above */}
      <div className="relative flex justify-center mb-6">
        <div className="px-6 py-2.5 border-2 rounded" style={{ 
          borderColor: 'hsl(210, 100%, 45%)',
          background: 'linear-gradient(135deg, hsla(210, 100%, 45%, 0.1), hsla(280, 85%, 55%, 0.1))',
          boxShadow: 'none',
          borderWidth: '2px'
        }}>
          <span className="text-sm font-bold" style={{ 
            letterSpacing: '1.5px',
            color: '#000000',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontSize: '13px'
          }}>FEE RECEIPT</span>
        </div>
      </div>

      {/* Receipt No and Date */}
      <div className="relative flex justify-between items-baseline mb-6" style={{ fontSize: '14px' }}>
        <div className="flex items-baseline" style={{ color: 'hsl(210, 100%, 45%)' }}>
          <span className="font-semibold" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>NO. :</span>
          <span className="ml-2 border-b-2 inline-block min-w-[100px] text-center" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.4',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.receiptNo || ""}
          </span>
        </div>
        
        <div className="flex items-baseline" style={{ color: 'hsl(210, 100%, 45%)' }}>
          <span className="font-semibold" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>DATE:</span>
          <span className="ml-2 border-b-2 inline-block min-w-[120px] text-center" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.4',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formatDate(formData.date)}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative space-y-6" style={{ color: 'hsl(210, 100%, 45%)', fontSize: '14px' }}>
        <div className="flex items-baseline">
          <span className="font-semibold mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>WITH RECEIVED THANKS FROM M/S.</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.receivedFrom || ""}
          </span>
        </div>

        <div className="flex items-baseline">
          <span className="font-semibold mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>STD.</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.std || ""}
          </span>
          <span className="font-semibold ml-10 mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>RS.</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.amountRs || ""}
          </span>
        </div>

        <div className="border-b-2 min-h-[26px] pl-2" style={{ 
          borderColor: 'hsl(210, 60%, 70%)',
          borderWidth: '2px',
          lineHeight: '1.6',
          paddingBottom: '4px',
          fontFamily: 'Arial, Helvetica, sans-serif',
          color: '#000000'
        }}>
          {formData.amountWords || ""}
        </div>

        <div className="flex items-baseline">
          <span className="font-semibold mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>BY CASH/CHEQUE</span>
          <span className="ml-2 mr-1 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>(No.):</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.paymentMode === "cheque" ? (formData.chequeNo || "") : (formData.paymentMode ? formData.paymentMode.toUpperCase() : "")}
          </span>
          <span className="font-semibold ml-10 mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>DATE</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formatDate(formData.paymentDate)}
          </span>
        </div>

        <div className="flex items-baseline">
          <span className="font-semibold mr-3 whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>RS.</span>
          <span className="border-b-2 flex-1 pl-2" style={{ 
            borderColor: 'hsl(210, 60%, 70%)',
            borderWidth: '2px',
            lineHeight: '1.5',
            minHeight: '22px',
            display: 'inline-block',
            paddingBottom: '2px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#000000'
          }}>
            {formData.amountWords || ""}
          </span>
        </div>

        {/* Signature Box */}
        <div className="flex justify-end mt-20">
          <div className="w-56 h-32 p-4 flex flex-col justify-between border-2 rounded" style={{ 
            borderColor: 'hsl(280, 85%, 55%)',
            borderWidth: '2px',
            background: 'linear-gradient(135deg, hsla(280, 85%, 55%, 0.1), hsla(340, 95%, 50%, 0.1))',
            boxShadow: 'none'
          }}>
            <div className="text-xs font-semibold mb-3" style={{ 
              color: 'hsl(280, 85%, 55%)',
              fontFamily: 'Arial, Helvetica, sans-serif'
            }}>Receivers Sign.</div>
            <div className="text-center italic" style={{ 
              fontFamily: 'Brush Script MT, cursive',
              color: '#000000',
              fontSize: '24px',
              fontWeight: 'bold',
              lineHeight: '1.3',
              marginTop: 'auto'
            }}>
              Sandip Patel
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};
