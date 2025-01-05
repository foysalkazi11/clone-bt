function getImage(image: string | File | Image) {
  if (image instanceof File) return URL.createObjectURL(image);
  else if (typeof image === "string") return image;
  else return image.url;
}

export default getImage;

export const getPlaceholderImage = () => {
  return "/assets/images/placeholder/view.png";
};
