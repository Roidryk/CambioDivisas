import { data } from "./weekTable.vue";

export const initializeData = () => {
const cryptocurrencyArray = [
{ name: "Bitcoin", day_1: 50000, day_2: 49000, day_3: 51000, day_4: 52000, day_5: 53000, day_6: 54000, day_7: 55000 },
{ name: "Ethereum", day_1: 2000, day_2: 2100, day_3: 2200, day_4: 2300, day_5: 2400, day_6: 2500, day_7: 2600 },
{ name: "Ripple", day_1: 1.5, day_2: 1.6, day_3: 1.7, day_4: 1.8, day_5: 1.9, day_6: 2, day_7: 2.1 },
{ name: "Litecoin", day_1: 150, day_2: 160, day_3: 170, day_4: 180, day_5: 190, day_6: 200, day_7: 210 },
{ name: "Cardano", day_1: 0.5, day_2: 0.6, day_3: 0.7, day_4: 0.8, day_5: 0.9, day_6: 1, day_7: 1.1 },
];
data.value = cryptocurrencyArray;
};
