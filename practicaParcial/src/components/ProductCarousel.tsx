import React from 'react';
import type { Product } from '../types/Product';
import '../styles/ProductCarousel.css';

interface ProductCarouselProps {
  product: Product | null;
  onNext: () => void;
  onPrevious: () => void;
}

const formatCOP = (price: number): string => {
  return `$${price.toLocaleString('es-CO')}`;
};


export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  product,
  onNext,
  onPrevious,
}) => {
  if (!product) {
    return (
      <div className="carousel-container">
        <div className="carousel-empty">
          <p>No hay productos disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="carousel-container">
      <div className="carousel-content">
        <button
          className="carousel-button carousel-button--prev"
          onClick={onPrevious}
          aria-label="Producto anterior"
        >
          ❮
        </button>

        <div className="carousel-product">
          <div className="product-info">
            <h2 className="product-name">{product.name}</h2>
            {product.description && (
              <p className="product-description">{product.description}</p>
            )}
            <div className="product-price">
              <span className="price-label">Precio:</span>
              <span className="price-value">{formatCOP(product.price)}</span>
            </div>
          </div>
        </div>

        <button
          className="carousel-button carousel-button--next"
          onClick={onNext}
          aria-label="Siguiente producto"
        >
          ❯
        </button>
      </div>
    </div>
  );
};
