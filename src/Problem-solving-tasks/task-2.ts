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
