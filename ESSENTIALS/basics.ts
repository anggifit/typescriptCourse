let age: string | number = 25;

age = "25";
// age= {25} // This will cause an error because the type is not assignable

/* ARRAY TYPES: */

// Option 1: Using a single type
let names: string[] = ["Alice", "Bob", "Charlie"]; // array of strings
let user: (string | number)[]; // array of strings and numbers

user = ["Alice", 30, "Bob", 25]; // valid assignment

// Option 2: Using a <type>[]

let numbers: Array<number> = [1, 2, 3, 4, 5]; // array of numbers
let newUsers: Array<string | number>; // array of strings and numbers
newUsers = ["Alice", 30, "Bob", 25]; // valid assignment

// Option 3: Using a tuple
let userTuple: [string, number, boolean]; // tuple with a string and a number

userTuple = ["Alice", 30, true]; // valid assignment
// userTuple = ["Alice", 30, true, "extra"] // This will cause an error because the tuple length is fixed

let arrayTuple: [string, number][]; // array of tuples with a string and a number
arrayTuple = [
  ["Alice", 30],
  ["Bob", 25],
  ["Charlie", 35],
]; // valid assignment

/* OBJECTS TYPES */
let userObject: {
  name: string;
  age: number | string;
  isActive: boolean;
  hobbies?: string[]; // optional property
} = {
  name: "Alice",
  age: 30,
  isActive: true,
  hobbies: ["reading", "dancing"], // optional property can be included
};

//important:
let userObject2: {} = ""; // this is valid because {} can be any object, any true object will be valid

//for these reason we can use the Record type, it is a generic type that allows you to define an object with specific key-value pairs.
// Record<keyType, valueType>
let userRecord: Record<string, string | number | boolean> = {
  name: "Alice",
  age: 30,
  isActive: true,
};
