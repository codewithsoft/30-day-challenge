
// const hobbies = ["Football", "Coding", "Gaming", "Reading", "Music"];

// console.log(hobbies[0]);
// console.log(hobbies.length);

const cars = ["Toyota", "BMW", "Lexus", "Benz", "Honda"];

cars.push("Ferrari");

cars.pop();

cars[1] = "Mercedes";

console.log(cars);
console.log(cars.length);

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let number = 7;

for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

const hobbies = ["Football", "Coding", "Gaming", "Reading", "Music"];

for (let hobby of hobbies) {
    console.log(hobby);
}

let count = 5;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Go!"); 


const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

console.log(total);