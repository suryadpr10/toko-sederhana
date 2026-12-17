const {p,d,f}=require("./utils");
const {prc}=require("./order");
const {r1}=require("./report");

var hasil=prc({
  items:[{n:"Kopi",q:2,h:25000},{n:"Roti",q:3,h:15000}],
  member:"gold",
  kupon:"HEMAT10",
  kota:"jember"
});

console.log("Harga 3 x 5000 =",f(p(3,5000)));
console.log("Diskon 10% dari 200000 =",f(d(200000,10)));
console.log("Total bayar =",f(Math.round(hasil.total)));
console.log(r1([{nama:"Budi",total:50000},{nama:"Sari",total:75000}]));
