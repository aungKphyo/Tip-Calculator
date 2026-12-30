let bill = document.getElementById("bill_amount");
let tip = document.getElementById("tip_percentage");
let total = document.getElementById("total")
let amount = bill.value

function calculate(){
    let billvalue = Number(bill.value);
    let tipvalue = Number(tip.value);
    let totalvalue = billvalue+(billvalue*(tipvalue/100))
    total.textContent = totalvalue
}