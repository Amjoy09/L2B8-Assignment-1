// Problem 01: Multiply Value

function multiplyValue(value: number, multiplier: number = 2): number {
  return value * multiplier;
}

// Problem 02: processInput

function processInput(value: string | number | boolean): string | number {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    if (value) {
      return "Active";
    } else {
      return "Inactive";
    }
  }
}

// Problem 03: formatCoordinate

function formatCoordinate(
  coordinate: readonly [number, number, string],
): string {
  return `Location: ${coordinate[2]} (${coordinate[0]}, ${coordinate[1]})`;
}

// Problem 04: concatenateArrays

function concatenateArrays<T>(...arrays: T[][]): T[] {
  let result: T[] = [];

  for (const array of arrays) {
    result.push(...array);
  }

  return result;
}

// Problem 05: getPopularCourses

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

// Function

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  return courses.filter((course) => {
    return course.isPublished === true && course.students >= minStudents;
  });
}

// Problem 06: pluckValues

function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

// Problem 07

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

// Problem 08

function validateAgeAsync(age: number): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    if (age < 18) {
      reject(new Error("Access Denied: Must be 18 or older"));
    } else {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    }
  });
}
