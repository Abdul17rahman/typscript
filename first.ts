// const sum = function (a:number, b:number) {
//     return a + b
// }

// console.log(sum(5, 6))

//boolean
let isCool: boolean;

isCool = true;

// strings
let eyeColor: string = "hello";

// string literal
let statement: string = `I am a ${isCool}`;

// Arrays
let cars: string[] = ["Toyota", "Benz", "Raum"];

let cars2: string[] = ["Subaru", "lexus"];

function add() {
  return "I am adding";
}

//Object
let obj: object = {
  name: "hello",
};

//null and undefined

let meh: undefined = undefined;
let nell: null = null;

// tuple
let types: [string, number];
types = ["Subaru", 400];

// Enums - default values
enum Size {
  small = "S",
  medium = "M",
  large = "L",
}
let sizeName: string = Size.medium;

console.log(sizeName);

// Any ------ any type
let whatever: any = "abdul";
whatever = 4;

// Void - function that doesnt return
let sing = function (): void {
  console.log("lalala");
};

// Never - function that never return or continues
let error = (): never => {
  throw Error("error");
};
