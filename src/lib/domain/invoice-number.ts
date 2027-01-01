export function parseInvoiceNumber(invoiceNumber: string): {
  businessPartnerCode: string;
  invoiceMonth: string;
  sequence: string;
} | undefined {
  const match = /^([A-Za-z0-9]{1,12})-(\d{6})-(\d{2,3})$/.exec(invoiceNumber);
  if (match === null || Number(match[3]) === 0) {
    return undefined;
  }
  const [, businessPartnerCode, invoiceMonth, sequence] = match;
  return { businessPartnerCode, invoiceMonth, sequence };
}
