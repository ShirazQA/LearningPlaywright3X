// == Multiple condition==

    let age = 26;
    // age > 18  --> he will go goa else not
    // drink > 25 --> yes else no

    let is_shiraz_enjoy = age > 18 ? (age > 26 ? "Drink" : "No") : false;
    console.log('Can shiraz Drink? : ${is_shiraz_enjoy}');  


    let temp = 35;
let feel = (temp >= 40) ? "Very Hot" :
    (temp >= 30) ? "Hot" :
        (temp >= 20) ? "Warm" :
            (temp >= 10) ? "Cool" : "Cold";
console.log("7. Temperature:", temp, "| Feel:", feel);