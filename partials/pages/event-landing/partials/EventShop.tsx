"use client";

import type { EventData } from "data/events/types";
import styles from "./EventShop.module.scss";

interface EventShopProps {
  event: EventData;
}

const EventShop = ({ event }: EventShopProps): React.ReactElement => {
  const handleAddToCart = (itemName: string): void => {
    alert(`"${itemName}" added to cart! (Mock — checkout coming soon)`);
  };

  return (
    <div className={styles.shop}>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Swag Shop</h2>
      <p className="text-gray-600 mb-8">
        Get your reunion merch! Items ship to your address or pick up at the event.
      </p>

      <div className={styles.shop__grid}>
        {event.shopItems.map((item) => (
          <div key={item.id} className={styles.shop__card}>
            {/* Image placeholder */}
            <div
              className={styles.shop__image}
              style={{ backgroundColor: item.color }}
            >
              <span className={styles.shop__imageIcon}>{item.icon}</span>
            </div>

            <div className={styles.shop__content}>
              <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-gray-500 mb-2">{item.description}</p>
              )}
              {item.sizes && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.sizes.map((size) => (
                    <span
                      key={size}
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-gray-900">${item.price}</span>
                <button
                  type="button"
                  className={styles.shop__addBtn}
                  onClick={() => handleAddToCart(item.name)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventShop;
