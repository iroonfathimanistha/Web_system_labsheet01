const students = [
  {name: "Kavindu", age: 21, faculty: "Computing"},
  {name: "Nimesha", age: 22, faculty: "Engineering"},
  {name: "Dinuka", age: 23, faculty: "Business"}
];

// Print all student names
students.forEach(s => console.log("Name:", s.name));

// Filter students older than 21
const older = students.filter(s => s.age > 21);
console.log("Older than 21:", older);

// Map faculty names
const faculties = students.map(s => s.faculty);
console.log("Faculties:", faculties);


//Task 4.2: Object Containing an Array of Objects

const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    {name: "Kavindu", age: 21},
    {name: "Nimesha", age: 22},
    {name: "Dinuka", age: 23}
  ]
};

// Print teacher name
console.log("Teacher:", classroom.teacher);

// Add a new student
classroom.students.push({name: "Sithmi", age: 20});

// Print all student names
classroom.students.forEach(s => console.log("Student:", s.name));
