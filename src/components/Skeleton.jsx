import React from "react";

const Skeleton = () => {

  const items = Array(8).fill(0);

  return (
    <div className="grid">

      {items.map((_, index) => (
        <div className="card skeleton" key={index}></div>
      ))}

    </div>
  );
};

export default Skeleton;