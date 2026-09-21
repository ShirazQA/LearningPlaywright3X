// ====JavaScript Identifier IQ====

let validName = "starts with letter"; // valid identifier
let _validName = "starts with underscore"; // valid identifier
let $validName = "starts with dollar sign"; // valid identifier

let item1 = "letter than digit"; // valid identifier
let _item1 = "underscore than digit";  // valid identifier
let $item1 = "dollar sign than digit";  // valid identifier
let a1_b2 = "mixed letters and digits underscore";  // valid identifier

// let 1stPlace = 'Invalid'
// let 2ndItem = 'Invalid'  // invalid identifier, cannot start with digit


//Keywords cannot be used as identifiers. they are reserved words

// let class = "Invalid"  // invalid identifier, cannot use keywords
// let function = "Invalid"  // invalid identifier, cannot use keywords
//let const = "Invalid"  // invalid identifier, cannot use keywords
let Function = "Valid"  // valid identifier, case sensitive

let MyVar = "uppercase M";
let myvar = "lowercase m";  // valid identifier, case sensitive


//unicode characters can be used in identifiers
let cafe = "unicode letter e";  // valid identifier, can use unicode characters
let \u0065 = "unicode letter e";  // valid identifier, can use unicode characters
let \u005f = "unicode underscore";  // valid identifier, can use unicode characters

// let my-name = "Invalid"  // invalid identifier, cannot use hyphen
// let my name = "Invalid"  // invalid identifier, cannot use space
// let my@name = "Invalid"  // invalid identifier, cannot use special characters
// let my#name = "Invalid"  // invalid identifier, cannot use special characters
// let my!name = "Invalid"  // invalid identifier, cannot use special characters



