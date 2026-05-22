"use client";

import { useState } from "react";
import { getMenuImage } from "@/lib/menuImages";

export default function FoodCard({
  item,
  variant = "menu",
  quantity = 0,
  onQuantityChange,
  onDelete,
}) {
  const [showDetails, setShowDetails] = useState(false);
  const imageSrc = getMenuImage(item);

  return (
    <>
      <article className={`food-card food-card--${variant}`}>
        <div className="food-card__media">
          <img src={imageSrc} alt={item.name} loading="lazy" />
          <div className="food-card__actions">
            <button
              type="button"
              className="food-card__btn-details"
              onClick={() => setShowDetails(true)}
            >
              Details
            </button>
            {variant === "order" && onQuantityChange && (
              <button
                type="button"
                className="food-card__btn-cart"
                aria-label={`Add ${item.name}`}
                onClick={() => onQuantityChange(item.id, quantity + 1)}
              >
                🛒
              </button>
            )}
          </div>
        </div>
        <div className="food-card__body">
          <h3 className="food-card__title">{item.name}</h3>
          <div className="food-card__meta">
            <span>{item.category}</span>
            <span className="food-card__price">₹{item.price.toFixed(0)}</span>
          </div>
          {variant === "order" && onQuantityChange && (
            <div className="food-card__qty">
              <button
                type="button"
                onClick={() => onQuantityChange(item.id, Math.max(0, quantity - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => onQuantityChange(item.id, quantity + 1)}
              >
                +
              </button>
            </div>
          )}
          {variant === "menu" && onDelete && (
            <button
              type="button"
              className="food-card__remove"
              onClick={() => onDelete(item.id)}
            >
              Remove item
            </button>
          )}
        </div>
      </article>

      {showDetails && (
        <div className="modal-backdrop" onClick={() => setShowDetails(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <img src={imageSrc} alt={item.name} className="modal-card__img" />
            <h3>{item.name}</h3>
            <p className="modal-card__cat">{item.category}</p>
            <p>{item.description || "Freshly prepared for you."}</p>
            <p className="modal-card__price">₹{item.price.toFixed(2)}</p>
            <button type="button" onClick={() => setShowDetails(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
