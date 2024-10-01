export function isEmptyObj(obj: object = {}) {
  return Object.keys(obj).length === 0;
}

export function areAllObjValuesIsEmpty(obj: { [key: string]: any } = {}) {
  for (const key in obj) {
    if (obj[key] !== "") {
      return false; // If any property value is not an empty string, return false
    }
  }
  return true; // If all property values are empty strings, return true
}

// Output: true
