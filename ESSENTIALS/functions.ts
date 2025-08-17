function greeting(a: string, b: string): string {
  return `Hello ${a} and ${b}`;
}

// when  a function doesn't return anything, you can use void type
function handleClick(): void {
  console.log("button clicked");
}

//when a function never ends, you can use never type
function throwError(message: string): never {
  throw new Error(message);
}

//when a function use a callback as an argument, you can use a function type
function handleSecondClick(callback: () => void): void {
  callback();
}

handleSecondClick(handleClick);

type Member = {
  name: string;
  age: number;
  greet: (a: string, b: string) => string;
};

let newMember: Member = {
  name: "John",
  age: 30,
  greet: greeting("John", "Doe"),
};
