export interface Payment {
    id: string;
    date: string; // ISO string
    amount: number;
    type: 'EMI' | 'PREPAYMENT';
}

export interface Loan {
    id: string;
    name: string;
    principalAmount: number;
    interestRate: number; // Annual percentage
    tenureMonths: number;
    startDate: string; // ISO string
    emiDate: number; // Day of month (1-31)
    payments: Payment[];
    status: 'ACTIVE' | 'CLOSED';
}

export interface LoanMetrics {
    outstandingBalance: number;
    paidPrincipal: number;
    paidInterest: number;
    totalPaid: number;
    progress: number;
}

export type LoanContextType = {
    loans: Loan[];
    addLoan: (loan: Omit<Loan, 'id' | 'payments' | 'status'>) => void;
    addPayment: (loanId: string, payment: Omit<Payment, 'id'>) => void;
    deleteLoan: (id: string) => void;
    getLoan: (id: string) => Loan | undefined;
};
