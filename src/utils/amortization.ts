export interface AmortizationRow {
    month: number;
    emi: number;
    interestComponent: number;
    principalComponent: number;
    outstandingBalance: number;
}

export const generateAmortizationSchedule = (
    principal: number,
    annualRate: number,
    tenureMonths: number
): AmortizationRow[] => {
    let balance = principal;
    const monthlyRate = annualRate / 12 / 100;

    // Calculate EMI
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);

    const schedule: AmortizationRow[] = [];

    for (let month = 1; month <= tenureMonths; month++) {
        const interest = balance * monthlyRate;
        const principalPaid = emi - interest;
        balance -= principalPaid;

        // Handle floating point precision issues at the end
        if (balance < 0) balance = 0;

        schedule.push({
            month,
            emi,
            interestComponent: interest,
            principalComponent: principalPaid,
            outstandingBalance: balance
        });

        if (balance === 0) break;
    }

    return schedule;
};
