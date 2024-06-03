import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import styles from "../Post.module.scss";

interface ImagesProps {
  images: Image[];
  onModal: EModal;
}

const Images = ({ images = [], onModal }: ImagesProps) => {
  return (
    <div className={styles.image_list}>
      {images?.map((image) => (
        <button
          key={image.url}
          className={styles.image}
          onClick={() => onModal({ image: image.url })}
        >
          <img src={image.url} alt="attachment" />
        </button>
      ))}
    </div>
  );
};

export default Images;
