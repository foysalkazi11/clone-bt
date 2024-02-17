function getImage(image: string | File) {
  if (image instanceof File) return URL.createObjectURL(image);
  else return image;
}

export default getImage;
