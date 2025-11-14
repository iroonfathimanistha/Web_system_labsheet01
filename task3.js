//3. Objects – Basics
//Task 3.1: Creating and Accessing Objects
const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"]
};

// Print name & faculty
console.log("Name:", student.name);
console.log("Faculty:", student.faculty);

// Add new property year
student.year = 2025;

// Change age
student.age = 22;

// Print all subjects
student.subjects.forEach(sub => console.log("Subject:", sub));
