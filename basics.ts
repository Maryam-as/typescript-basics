// Primitives: number, string, boolean
// More complex types: arrays, objects
// Function types, parameters

/**
 * Primitives
 */

let age: number;
age = 12;
age = 12.1;
// age = "12";

let userName: string;
userName = "Mary";

let isInstructor: boolean;
isInstructor = false;

// let hobbies: null; // We typically DON'T assign type 'null'
// hobbies = 12;
// Instead we use types 'null' & 'undefined' in a slightly different way

/**
 * More complex types
 */

let hobbies: string[]; // This tells TypeScript that we want an array of strings in hobbies
let nums: number[];
let booleans: boolean[];

hobbies = ["Sports", "Cooking"];

// let person: any; // fallback type which we should NOT use it

/**
 * Type aliases
 */
type Person = {
  // object type defenition
  name: string;
  age: number;
};

let person: Person;

person = {
  name: "Max",
  age: 32,
};

// person = {
//   isEmployee: true,
// };

let people: Person[]; // This tells TypeScript that people is an array of such an object

/**
 * Type inference
 */
let course = "React - The Complete Guide";
// course = 12345;

/**
 * Union type
 */
let course2: string | number = "React - The Complete Guide";
course2 = 12345;

let userName2: string | string[];

/**
 * Functions & types
 */
function add(a: number, b: number) {
  return a + b; // return type is inferred as number
}

function printOutput(value: any) {
  console.log(value); // return type is void since the function doesn't return a value
}

/**
 * Generics
 *
 * Generics allow us to create reusable components that work with multiple types
 * instead of locking a function or class to one specific type.
 *
 * The syntax <T> introduces a type variable (T = "type") that acts as a placeholder
 * for whatever type the user provides when calling the function.
 */

function insertAtBeginning<T>(array: T[], value: T) {
  // T stands for "Type" — it makes the function flexible while keeping type safety
  // The array parameter is an array of elements of type T
  // The value parameter is also of type T
  const newArray = [value, ...array];
  return newArray; // TypeScript infers the return type as T[]
}

// Example usage:
const demoArray = [1, 2, 3];
const updatedArray = insertAtBeginning(demoArray, -1); // T = number → returns number[]
const stringArray = insertAtBeginning(["a", "b", "c"], "d"); // T = string → returns string[]

// If we try to mix types, TypeScript will throw an error for type mismatch
// e.g., insertAtBeginning([1, 2, 3], "a"); ❌

// TypeScript still knows the type of elements in the returned array
// so it prevents invalid operations:
// updatedArray[0].split(""); // ❌ Error: number doesn't have split()
