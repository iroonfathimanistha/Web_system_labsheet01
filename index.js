//task 1.1
// Creating array
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("Fruits:", fruits);

// Print first and last item
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// Add a new fruit at the end
fruits.push("Pineapple");
console.log("After adding:", fruits);

// Remove second fruit ("Banana")
fruits.splice(1, 1);
console.log("After removing 2nd fruit:", fruits);

// Length of the array
console.log("Length of array:", fruits.length);
// task 1.2
//using for loop
for (let i = 0; i < fruits.length; i++) {
  console.log("For loop:", fruits[i]);
}
 //using for each loop
 fruits.forEach(fruit => {
  console.log("forEach:", fruit);
});

