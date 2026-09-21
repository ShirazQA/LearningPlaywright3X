let environment = "staging";
let basURL = environment == "prod" ? "http://api.exampke.com" : "http://staging-api.example.com";
console.log(basURL);