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
