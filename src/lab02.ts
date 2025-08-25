
class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    addCourse(course: Course) {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }
}

const students: Student[] = [
    new Student(1, "A", [
        new Course("Math", 3.5),
        new Course("Physics", 3.0),
        new Course("Chemistry", 4.0),
        new Course("English", 3.2),
    ]),
    new Student(2, "B", [
        new Course("Math", 2.8),
        new Course("Physics", 3.7),
        new Course("Chemistry", 3.9),
        new Course("English", 3.5),
    ]),
    new Student(3, "C", [
        new Course("Math", 3.9),
        new Course("Physics", 3.6),
        new Course("Chemistry", 3.8),
        new Course("English", 4.0),
    ]),
];


console.log("ข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มรายวิชา):");
students.forEach(s => {
    console.log(`ID: ${s.studentID}, Name: ${s.name}`);
    s.courses.forEach(c => {
        console.log(`  วิชา: ${c.name}, เกรด: ${c.grade}`);
    });
    console.log(`  เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}`);
});

students[0].addCourse(new Course("Biology", 3.7));
students[1].addCourse(new Course("Biology", 3.2));
students[2].addCourse(new Course("Biology", 3.9));

console.log("\nข้อมูลนักศึกษาทุกคน (หลังเพิ่มรายวิชา):");
students.forEach(s => {
    console.log(`ID: ${s.studentID}, Name: ${s.name}`);
    s.courses.forEach(c => {
        console.log(`  วิชา: ${c.name}, เกรด: ${c.grade}`);
    });
    console.log(`  เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}`);
});
