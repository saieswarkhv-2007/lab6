import React from "react";

const ProductCard = ({ product }) => {

  return (
    <div className="card">

      <img src={product.thumbnail} width="150" />

      <h3>{product.title}</h3>

      <p>Price: ${product.price}</p>

      <p>{product.brand}</p>

    </div>
  );
};

export default ProductCard;