const instructions = 'Use your Quotation Reference (e.g., QTN-PHALZ-...) or Phone Number as transfer narration, then submit payment confirmation or send your receipt on WhatsApp (0816 049 4886) for immediate scheduling.'

// Verified by the company. Built in so customers see them at once, even when the backend is slow
// or unreachable. Changing an account in the staff dashboard does not change it here.
export const banks = [
  { id: 'bank-jaiz', bankName: 'Jaiz Bank', accountNumber: '0027499975' },
  { id: 'bank-zenith', bankName: 'Zenith Bank', accountNumber: '1310422643' },
  { id: 'bank-moniepoint', bankName: 'Moniepoint MFB', accountNumber: '5363678214' },
].map((bank) => ({ ...bank, accountName: 'Phalz Solar Energy Limited', accountType: 'Corporate NGN Account', instructions }))
