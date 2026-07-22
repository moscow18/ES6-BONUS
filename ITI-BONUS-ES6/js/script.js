
const employees = [
  {
    id: 1,
    name: "Ahmed",
    age: 22,
    salary: 6000,
    department: "IT",
    active: true
  },
  {
    id: 2,
    name: "Sara",
    age: 27,
    salary: 8500,
    department: "HR",
    active: true
  },
  {
    id: 3,
    name: "Ali",
    age: 20,
    salary: 4500,
    department: "IT",
    active: false
  },
  {
    id: 4,
    name: "Mona",
    age: 30,
    salary: 10000,
    department: "Finance",
    active: true
  },
  {
    id: 5,
    name: "Omar",
    age: 24,
    salary: 7000,
    department: "Marketing",
    active: false
  },
  {
    id: 6,
    name: "Youssef",
    age: 29,
    salary: 12000,
    department: "IT",
    active: true
  }
];

//part 1


// for

for (i=0 ; i < employees.length ; i++)
{
    console.log(employees[i].name);
}
// for of 

for (const employee of employees) {
    console.log(employee.name);

    
}

//for each

employees.forEach(employee => console.log(employee.name));


//for in 

for (let index in employees) {
  console.log(index);}


//Active Employees
for (let i = 0; i < employees.length; i++) {
  if (employees[i].active) {
    console.log(employees[i]);
  }
}




// part 2



//Arrow Function


const welcome = (name) => `Welcome ${name}`;
console.log(welcome("sara"));


//Destructuring

const employee = employees[0];

const { name, salary } = employee;

console.log(name);
console.log(salary);



//Spread Operator
const newEmployee = {
    ...employee,
    country: "Egypt"
};

console.log(newEmployee);


//Template Literal
console.log(`${employee.name} works in ${employee.department} and earns ${employee.salary}`);






// Part 3


// Q1
const employeeNames = employees.map(employee => employee.name);
console.log(employeeNames);

// Q2
const employeeSalaries = employees.map(employee => employee.salary);
console.log(employeeSalaries);

// Q3
const employeeInfo = employees.map(employee => `${employee.name} (${employee.department})`);
console.log(employeeInfo);

// Q4
const increasedSalaries = employees.map(employee => ({
    ...employee,
    salary: employee.salary + 1000
}));

console.log(increasedSalaries);








// Part 4


// Q1
const salaryGreater7000 = employees.filter(employee => employee.salary > 7000);
console.log(salaryGreater7000);

// Q2
const itEmployees = employees.filter(employee => employee.department === "IT");
console.log(itEmployees);

// Q3
const activeEmployees = employees.filter(employee => employee.active);
console.log(activeEmployees);

// Q4
const youngEmployees = employees.filter(employee => employee.age < 25);
console.log(youngEmployees);

// Q5
const itHighSalary = employees.filter(employee =>
    employee.department === "IT" &&
    employee.salary > 5000
);

console.log(itHighSalary);







// Part 5


// Q1
const firstHighSalary = employees.find(employee => employee.salary > 9000);
console.log(firstHighSalary);

// Q2
const firstHR = employees.find(employee => employee.department === "HR");
console.log(firstHR);

// Q3
const firstInactive = employees.find(employee => !employee.active);
console.log(firstInactive);

// Q4
const employee100 = employees.find(employee => employee.id === 100);
console.log(employee100);






// Part 6


// Q1
const activeNames = employees
    .filter(employee => employee.active)
    .map(employee => employee.name);

console.log(activeNames);

// Q2
const itNames = employees
    .filter(employee => employee.department === "IT")
    .map(employee => employee.name);

console.log(itNames);

// Q3
const highSalaryNames = employees
    .filter(employee => employee.salary > 7000)
    .map(employee => employee.name);

console.log(highSalaryNames);

// Q4
const bonus = employees.map(employee => ({
    employee: employee.name,
    bonus: employee.salary * 0.10
}));

console.log(bonus);

// Q5
const firstLetters = employees.map(employee => employee.name[0]);

console.log(firstLetters);






// Part 7


const numbers = [5,12,8,20,15,30,3,40];

// Q1
console.log(numbers.filter(number => number > 10));

// Q2
console.log(numbers.map(number => number * 2));

// Q3
console.log(numbers.find(number => number > 25));

// Q4
numbers.forEach(number => console.log(number));

// Q5
console.log(numbers.map(number => `Number is ${number}`));




// Part 8


const product = {
    id:1,
    title:"Laptop",
    price:25000,
    category:"Electronics"
};

// Q1
for(let key in product){
    console.log(key);
}

// Q2
for(let key in product){
    console.log(product[key]);
}

// Q3
const newProduct = {
    ...product,
    stock:15
};

console.log(newProduct);

// Q4
const {id,title,price,category} = product;

console.log(id);
console.log(title);
console.log(price);
console.log(category);






// Part 9


function dashboard(){

    console.log(`Total Employees : ${employees.length}`);

    console.log(`Active Employees : ${employees.filter(employee => employee.active).length}`);

    console.log(`Inactive Employees : ${employees.filter(employee => !employee.active).length}`);

    console.log(`IT Employees : ${employees.filter(employee => employee.department === "IT").length}`);

    console.log(`Highest Salary : ${Math.max(...employees.map(employee => employee.salary))}`);

    console.log(`First HR Employee : ${employees.find(employee => employee.department === "HR").name}`);

    console.log("Employee Names:");

    employees.forEach(employee => console.log(employee.name));

}

dashboard();



// Bonus


// Q1
const totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);

console.log(totalSalary);

// Q2
const averageSalary = totalSalary / employees.length;

console.log(averageSalary);

// Q3
const highestSalary = employees.reduce((max, employee) =>
    employee.salary > max ? employee.salary : max,
0);

console.log(highestSalary);

// Q4
const activeCount = employees.reduce((count, employee) =>
    employee.active ? count + 1 : count,
0);

console.log(activeCount);