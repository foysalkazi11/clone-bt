function getIntDate(date: any, splitter: string = "-") {
  const parts = date.split(splitter);
  if (splitter === "/") {
    return new Date(parts[2], parts[0] - 1, parts[1]);
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export default getIntDate;
