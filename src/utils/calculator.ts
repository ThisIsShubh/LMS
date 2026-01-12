export const calculateEMI = (principal: number, annualRate: number, tenureMonths: number): number => {
    const monthlyRate = annualRate / 12 / 100;
    if (monthlyRate === 0) return principal / tenureMonths;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    return emi;
};

export const calculateTotalPayable = (emi: number, tenureMonths: number): number => {
    return emi * tenureMonths;
};

export const calculateTotalInterest = (totalPayable: number, principal: number): number => {
    return totalPayable - principal;
};

export const getNextEMIDate = (dayOfMonth: number): Date => {
    const today = new Date();
    let nextDate = new Date(today.getFullYear(), today.getMonth(), dayOfMonth);

    if (nextDate < today) {
        nextDate = new Date(today.getFullYear(), today.getMonth() + 1, dayOfMonth);
    }
    return nextDate; // Return Date object
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
};

export const calculateTenure = (principal: number, annualRate: number, emi: number): number => {
    const monthlyRate = annualRate / 12 / 100;
    if (monthlyRate === 0) return principal / emi;

    const numerator = Math.log(1 - (monthlyRate * principal) / emi);
    const denominator = Math.log(1 + monthlyRate);

    if (isNaN(numerator) || denominator === 0) return 0;

    return -(numerator / denominator);
};

export const evaluateLoanState = (
    principal: number,
    annualRate: number,
    payments: { amount: number }[]
): {
    outstandingBalance: number;
    paidPrincipal: number;
    paidInterest: number;
    totalPaid: number;
} => {
    let balance = principal;
    const monthlyRate = annualRate / 12 / 100;
    let totalPaidPrincipal = 0;
    let totalPaidInterest = 0;
    let totalPaid = 0;

    // Sort payments by date if we had dates, but we'll assume chronological for now or just process summation
    // Actually, strictly speaking, interest depends on WHEN payment is made. 
    // For this MVP, we assume payments effectively clear the interest accrued for that month first.

    payments.forEach(payment => {
        // Calculate interest for one month on the CURRENT balance
        // NOTE: This assumes 1 payment = 1 month of interest. 
        // If multiple payments happen in a month, this is slightly inaccurate but acceptable for MVP.
        const interestForPeriod = balance * monthlyRate;

        let principalComponent = 0;
        let interestComponent = 0;

        if (payment.amount >= interestForPeriod) {
            interestComponent = interestForPeriod;
            principalComponent = payment.amount - interestForPeriod;
        } else {
            interestComponent = payment.amount;
            principalComponent = 0;
        }

        balance -= principalComponent;
        if (balance < 0) balance = 0;

        totalPaidInterest += interestComponent;
        totalPaidPrincipal += principalComponent;
        totalPaid += payment.amount;
    });

    return {
        outstandingBalance: balance,
        paidPrincipal: totalPaidPrincipal,
        paidInterest: totalPaidInterest,
        totalPaid
    };
};
