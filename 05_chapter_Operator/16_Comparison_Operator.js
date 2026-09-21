//Comparison operators are used to compare two values and return a boolean value (true or false) based on the comparison.

//=.==,===,!=,!==,>,<,>=,<=

// = -- assignment operator, it is used to assign a value to a variable. It does not compare values.

// == -- loose comparison operator, it compares two values for equality after converting both values to a common type. It does not check for data type.

// === -- strict comparison operator, it compares two values for equality without converting them to a common type. It checks for data type as well. 

// >, <, >=, <= -- greater than, less than, greater than or equal to, less than or equal to operators are used to compare two values and return a boolean value based on the comparison.

console.log(3 > 4); 
console.log(3 < 4);
console.log(4 >= 4); //(4 > 4 or 4 == 4) -- true  or gate

console.log(5 == "5");
console.log(5 === "5"); // false, because data types are different

//strict check we will check both value and data type
//loose check we will check either value or data type

// ! --- not character

console.log(5 != "5"); // false, because values are equal
console.log(5 !== "5"); // true, because data types are different
//console.log(5 !=== "5"); // this does not exists !=== 