import { useState, useEffect } from 'react';
import { Appliance } from '../interfaces/estimator.types';

export const useAppliances = () => {
    const [appliances, setAppliances] = useState<Appliance[]>(() => {
        const saved = localStorage.getItem('watts_appliances');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('watts_appliances', JSON.stringify(appliances));
    }, [appliances]);

    const addAppliance = (name: string, watts: number, hoursPerDay: number, kwhTariff: number) => {
        const kwhDiarios = (watts * hoursPerDay) / 1000;
        const kwhMensuales = kwhDiarios * 30;
        const calculatedMonthlyCost = kwhMensuales * kwhTariff;

        const newAppliance: Appliance = {
            id: crypto.randomUUID(),
            name,
            watts,
            hoursPerDay,
            kwhTariff,
            monthlyCost: parseFloat(calculatedMonthlyCost.toFixed(2))
        };

        setAppliances((prev) => [newAppliance, ...prev]);
    };

    const deleteAppliance = (id: string) => {
        setAppliances((prev) => prev.filter((app) => app.id !== id));
    };

    const totalMonthlyCost = appliances.reduce((sum, app) => sum + app.monthlyCost, 0);

    return {
        appliances,
        addAppliance,
        deleteAppliance,
        totalMonthlyCost: parseFloat(totalMonthlyCost.toFixed(2))
    };
};