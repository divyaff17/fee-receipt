import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface ReceiptFormProps {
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
  onFormChange: (field: string, value: string) => void;
}

export const ReceiptForm = ({ formData, onFormChange }: ReceiptFormProps) => {
  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-xl font-semibold mb-4 text-primary">Receipt Details</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="receiptNo">Receipt No.</Label>
            <Input
              id="receiptNo"
              value={formData.receiptNo}
              onChange={(e) => onFormChange("receiptNo", e.target.value)}
              placeholder="706"
            />
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => onFormChange("date", e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="receivedFrom">Received Thanks From M/S.</Label>
          <Input
            id="receivedFrom"
            value={formData.receivedFrom}
            onChange={(e) => onFormChange("receivedFrom", e.target.value)}
            placeholder="Student Name"
          />
        </div>

        <div>
          <Label htmlFor="std">STD.</Label>
          <Input
            id="std"
            value={formData.std}
            onChange={(e) => onFormChange("std", e.target.value)}
            placeholder="9 C"
          />
        </div>

        <div>
          <Label htmlFor="amountRs">Amount (Rs.)</Label>
          <Input
            id="amountRs"
            type="number"
            value={formData.amountRs}
            onChange={(e) => onFormChange("amountRs", e.target.value)}
            placeholder="5000"
          />
        </div>

        <div>
          <Label htmlFor="amountWords">Amount in Words</Label>
          <Input
            id="amountWords"
            value={formData.amountWords}
            onChange={(e) => onFormChange("amountWords", e.target.value)}
            placeholder="Five Thousand Only"
          />
        </div>

        <div>
          <Label>Payment Mode</Label>
          <RadioGroup
            value={formData.paymentMode}
            onValueChange={(value) => onFormChange("paymentMode", value)}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cash" id="cash" />
              <Label htmlFor="cash" className="cursor-pointer">Cash</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cheque" id="cheque" />
              <Label htmlFor="cheque" className="cursor-pointer">Cheque</Label>
            </div>
          </RadioGroup>
        </div>

        {formData.paymentMode === "cheque" && (
          <div>
            <Label htmlFor="chequeNo">Cheque No.</Label>
            <Input
              id="chequeNo"
              value={formData.chequeNo}
              onChange={(e) => onFormChange("chequeNo", e.target.value)}
              placeholder="123456"
            />
          </div>
        )}

        <div>
          <Label htmlFor="paymentDate">Payment Date</Label>
          <Input
            id="paymentDate"
            type="date"
            value={formData.paymentDate}
            onChange={(e) => onFormChange("paymentDate", e.target.value)}
          />
        </div>
      </div>
    </Card>
  );
};
