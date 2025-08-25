interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}
const employees: Employee[] = [
    { id: 1, name: "Alice", position: "Developer", salary: 60000 },
    { id: 2, name: "Bob", position: "Designer", salary: 55000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 75000 },
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name === name);
}

console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(emp => {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

const searchName = "Bob";
const found = findEmployeeByName(searchName);
console.log(`\nผลการค้นหาพนักงานชื่อ "${searchName}":`);
if (found) {
    console.log(`ID: ${found.id}, Name: ${found.name}, Position: ${found.position}, Salary: ${found.salary}`);
} else {
    console.log("ไม่พบพนักงาน");
}

