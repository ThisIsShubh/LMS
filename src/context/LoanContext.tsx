import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Loan, Payment, LoanContextType } from '../types';

const LoanContext = createContext<LoanContextType | undefined>(undefined);

export const LoanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [loans, setLoans] = useState<Loan[]>(() => {
        try {
            const stored = localStorage.getItem('loans');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error("Failed to load loans from local storage", e);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('loans', JSON.stringify(loans));
        } catch (e) {
            console.error("Failed to save loans to local storage", e);
        }
    }, [loans]);

    const addLoan = (loanData: Omit<Loan, 'id' | 'payments' | 'status'>) => {
        const newLoan: Loan = {
            ...loanData,
            id: uuidv4(),
            payments: [],
            status: 'ACTIVE',
        };
        setLoans((prev: Loan[]) => [...prev, newLoan]);
    };

    const addPayment = (loanId: string, paymentData: Omit<Payment, 'id'>) => {
        setLoans((prev: Loan[]) =>
            prev.map((loan: Loan) => {
                if (loan.id === loanId) {
                    const newPayment: Payment = {
                        ...paymentData,
                        id: uuidv4(),
                    };
                    return { ...loan, payments: [...loan.payments, newPayment] };
                }
                return loan;
            })
        );
    };

    const deleteLoan = (id: string) => {
        setLoans((prev: Loan[]) => prev.filter((loan: Loan) => loan.id !== id));
    };

    const getLoan = (id: string) => loans.find((l: Loan) => l.id === id);

    return (
        <LoanContext.Provider value={{ loans, addLoan, addPayment, deleteLoan, getLoan }}>
            {children}
        </LoanContext.Provider>
    );
};

export const useLoans = () => {
    const context = useContext(LoanContext);
    if (context === undefined) {
        throw new Error('useLoans must be used within a LoanProvider');
    }
    return context;
};
