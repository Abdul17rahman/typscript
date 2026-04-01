// const sum = function (a:number, b:number) {
//     return a + b
// }
// console.log(sum(5, 6))
//boolean
var isCool;
isCool = true;
// strings
var eyeColor = "hello";
// string literal
var statement = "I am a ".concat(isCool);
// Arrays
var cars = ["Toyota", "Benz", "Raum"];
var cars2 = ["Subaru", "lexus"];
function add() {
    return "I am adding";
}
//Object
var obj = {
    name: "hello",
};
//null and undefined
var meh = undefined;
var nell = null;
// tuple
var types;
types = ["Subaru", 400];
// Enums - default values
var Size;
(function (Size) {
    Size["small"] = "S";
    Size["medium"] = "M";
    Size["large"] = "L";
})(Size || (Size = {}));
var sizeName = Size.medium;
console.log(sizeName);
// Any ------ any type
var whatever = "abdul";
whatever = 4;
// Void - function that doesnt return
var sing = function () {
    console.log("lalala");
};
// Never - function that never return or continues
var error = function () {
    throw Error("error");
};
