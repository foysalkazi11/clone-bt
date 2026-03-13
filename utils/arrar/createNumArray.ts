const createNumArray = (num: number) =>
  Array.from({ length: num }, (_, i) => i + 1);

export default createNumArray;
