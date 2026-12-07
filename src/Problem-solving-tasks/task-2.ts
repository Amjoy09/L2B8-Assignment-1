// Problem 01: Multiply Value

function multiplyValue(value: number, multiplier: number = 2): number {
  return value * multiplier;
}

// Test Cases

// console.log("Test 1:", multiplyValue(10));

// console.log("Test 2:", multiplyValue(10, 5));

// console.log("Test 3:", multiplyValue(7, 0));

// Problem 02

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

// Test Cases

// console.log(processInput("  TypeScript  "));
// console.log(processInput(10));
// console.log(processInput(true));
// console.log(processInput(false));

// Problem 03

function formatCoordinate(
  coordinate: readonly [number, number, string],
): string {
  return `Location: ${coordinate[2]} (${coordinate[0]}, ${coordinate[1]})`;
}

// Test Cases

console.log(formatCoordinate([23.81, 90.41, "Dhaka"]));

console.log(formatCoordinate([22.35, 91.78, "Chittagong"]));
