export interface Appliance {
  id: string;
  name: string;
  watts: number;
  hoursPerDay: number;
  kwhTariff: number;
  monthlyCost: number;
}