import { Printer } from 'lucide-react';
export function PrintButton() { return <button className="print-button" type="button" onClick={() => window.print()}><Printer size={16}/> Print Practical Record</button>; }
