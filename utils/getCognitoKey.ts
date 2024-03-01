function getCognitoKey(query: string) {
  let value;
  for (let key in window.localStorage) {
    if (key.includes(query)) {
      value = localStorage.getItem(key);
      break;
    }
  }
  return value;
}

export default getCognitoKey;
