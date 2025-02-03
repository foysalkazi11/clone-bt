function isValidLink(str: string) {
  const urlRegex =
    /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(:[0-9]{1,5})?(\/[^\s]*)?$/i;
  return urlRegex.test(str);
}

export default isValidLink;
