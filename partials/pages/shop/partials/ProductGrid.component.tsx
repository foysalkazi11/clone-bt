'use client';
import React from 'react';
import type { Product, ShopCampaign } from 'types/product.types';
import { ProductCard } from './ProductCard.component';
import styles from '../shop.module.scss';

interface ProductGridProps {
  products: Product[];
  campaigns: ShopCampaign[];
}

export const ProductGrid = ({ products, campaigns }: ProductGridProps): React.ReactElement => (
  <div className={styles.productGrid}>
    {products.map((product) => (
      <ProductCard key={product._id} product={product} campaigns={campaigns} />
    ))}
  </div>
);
