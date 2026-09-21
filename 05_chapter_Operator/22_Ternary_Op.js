//== Ternary Operator (Conditional) Operator
// Condition either this or either that

let age = 20;
let is_shiraz_will_be_going_to_goa = age > 18 ? "Yes" : "No";
console.log(is_shiraz_will_be_going_to_goa);

// condition ? value(if true) : value(if false)


let responseTime = 850;  // ms
let sla = 1000;          // ms
let slaStatus = responseTime <= sla ? "Within SLA ✅" : "SLA breached ❌";
console.log(`Response: ${responseTime}ms — ${slaStatus}`);   // inside string back quote this line is known as string interpolation
