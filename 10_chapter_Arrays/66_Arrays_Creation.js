// Array literal (preferred)

let browsers = ["Chrome", "Firefox", "Safari"];
console.log(browsers);
console.log(browsers[2]);

// Array constructor
let scores = new Array(3); // creates [empty x 3]
console.log(scores);
console.log(scores.length);
scores[0] = "1";
scores[1] = "2";
scores[2] = "10";
 console.log(scores);

let scores2 = new Array(1, 2, 3); // creates [1, 2, 3]
console.log(scores2);


let numbers = new Array(100, 200, 300, 400);
console.log(numbers);
numbers[0] = "500";
console.log(numbers);


let test = Array.of(10, 20, 30, 40, 50);
console.log(test);
console.log(test.length);


 //Array.from()
let chars = Array.from("hello");
console.log(chars);
// ["h", "e", "l", "l", "o"]