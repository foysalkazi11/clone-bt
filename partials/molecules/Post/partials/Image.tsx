import styles from "../Post.module.scss";

interface ImagesProps {
  images?: Image[];
  onShowImage?: (image: string) => void;
}

const Images = ({ images, onShowImage }: ImagesProps) => {
  return (
    <div className={styles.image_list}>
      {images?.map((image) => (
        <button key={image.url} className={styles.image} onClick={() => onShowImage!(image.url!)}>
          <img src={image.url} alt="attachment" />
        </button>
      ))}
    </div>
  );
};

export default Images;
