import jsonData from "../data.json";

export default (await import('vue')).defineComponent({
components: {
DonutChart,
LineChart,
panel,
title,
GenericTable,
// Table,
},
data() {
return {
jsonData: jsonData,
// labels: ["01-1-2023", "01-2-2023", "03-1-2023", "04-1-2023", "05-1-2023", "06-1-2023", "07-1-2023"],
//   datosTabla: [
//     ["juanito", "1231", "22", "33", "12", "231"],
//     ["3", "784", "11", "4332", "3", "1"],
//     ["2", "784", "11", "4332", "3", "1"],
//     ["a", "784", "11", "4332", "3", "1"],
//     ["zxd", "784", "11", "hola que tal", "3", "1"],
//     ],
labels: [
"Nombre",
"01-1-2023",
"01-2-2023",
"03-1-2023",
"04-1-2023",
"05-1-2023",
"06-1-2023",
"07-1-2023",
"08-1-2023",
],
datosTabla: [
["Bitcoin", 10, 0.41, 0.74, 1.23, 1.51, 1.21, 0.98, 1.41],
["Ethereum", 7.31, 0.32, 1.45, 1.26, 1.21, 1.89, 2.5, 2.32],
["Ripple", 1.5, 1.6, 1.64, 2.41, 2.65, 2.75, 2.91, 3.12],
["Litecoin", 4, 12.3, 17.43, 32.86, 37.12, 31.5, 32.84, 34.74],
["Cardano", 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2],
["Shiba INU", 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.3],
["Bitcoin", 10, 0.41, 0.74, 1.23, 1.51, 1.21, 0.98, 1.41],
["Ethereum", 7.31, 0.32, 1.45, 1.26, 1.21, 1.89, 2.5, 2.32],
["Ripple", 1.5, 1.6, 1.64, 2.41, 2.65, 2.75, 2.91, 3.12],
["Litecoin", 4, 12.3, 17.43, 32.86, 37.12, 31.5, 32.84, 34.74],
["Cardano", 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2],
["Shiba INU", 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.3],
],
tablesettings: {
data: [], // Tus datos de la tabla
limit: 5,
search: "",
selected: [],
sortBy: "status",
sortType: "asc",
setting: {
checkbox: true,
limitOption: [
{
label: "5",
value: 5,
},
{
label: "10",
value: 10,
},
{
label: "50",
value: 50,
},
{
label: "100",
value: 100,
},
{
label: "200",
value: 200,
},
],
},
}
};
},
});
