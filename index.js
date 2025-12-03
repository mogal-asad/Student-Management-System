   // task 1

const actorsArray = [
  {
    name: "Prabhas",
    age: 37,
    color: "green",
    alive: true,
    hobbies: ["jumping", "laughing"],
    info: { height:6.3 }
  },

  {
    name: "Rithvik",
    age: 7,
    color: "blue",
    alive: false,
    hobbies: ["flying"],
    info: { height:3.7 }
  },

  {
    name: "Dulquer",
    age: 35,
    color: "red",
    alive: true,
    hobbies: ["running"],
    info: { height:6 }
  }
];


   // task2.1 age below 10

const task1 = [...actorsArray];
const underTen = task1.filter(item => item.age < 10);
console.log("Age < 10:", underTen);

   // task2.2 age above 10

const task2 = [...actorsArray];
const overTen = task2.filter(item => item.age > 10);
console.log("Age > 10:", overTen);

   // task2.3 find color green

const task3 = [...actorsArray];
const firstGreen = task3.find(item => item.color === "green");
console.log("First green item:", firstGreen);

   // task2.4 add new property

const task4 = [...actorsArray];
const newProp = task4.map( item=> ({
  ...item,
  profession:"acting"
}));
console.log("New Property",newProp);

   //  task 2.5 delete one property

const task5 = [...actorsArray];
const removedProperty = task5.map(item => {
  const newItem = {...item};
  delete newItem.alive;
  return newItem;
});
console.log("Property Removed:",removedProperty);

   // task2.6 use of each

const task6 = [...actorsArray];
task6.forEach(item =>{
  console.log("Item:",item)
});

   //  task 7 use of reduce

const task7 = [...actorsArray];
const totalAge = task7.reduce((sum, item) => sum + item.age, 0);
console.log("Total age:", totalAge);

   // task8 sort by age

const task8 = [...actorsArray];
const sortedByAge = task8.sort((a, b) => a.age - b.age);
console.log("Sorted by age:", sortedByAge);

   // task 9-Creating new array with only one property

const task9 = [...actorsArray];
const colors = task9.map(item => item.color);
console.log("Colors only:", colors);

   // task 10- use every if all items meet an condition 

const task10 = [...actorsArray];
const allAboveThree = task10.every(item => item.age > 3);
console.log("All age > 3?", allAboveThree);

   // task 11 Use some to check if at least one item meets a condition

const task11 = [...actorsArray];
const hasBlue = task11.some(item => item.color === "blue");
console.log("At least one blue?", hasBlue);

   //task 12-Convert array of names to a single string using join.

const copy12 = [...actorsArray];
const namesString = copy12.map(item => item.name).join(", ");
console.log("Names string:", namesString);

   // task 13-Combine your array with another using spread operator.

const task13 = [...actorsArray];
const extraArray = [
  { name: "Rana", age: 20, color: "yellow", alive: true }
];
const combined = [...task13, ...extraArray];
console.log("Combined array:", combined);
