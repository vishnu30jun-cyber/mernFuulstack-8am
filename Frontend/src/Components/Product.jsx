import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

const Product = ({
  elm: { title, description, thumbnail, category, rating },
}) => {
    const navigate =  useNavigate()
  const dispatch = useDispatch()
  const {user} = useSelector((state) => state.users);
  const handleAddCart = () => {
          if(!user){
            alert("user not login")
            navigate("/login")
          }
  };
  return (
    <div className="col-3">
      <div className="card text-center" style={{ height: "60vh" }}>
        <img
          src={thumbnail}
          className="card-img-top p-3"
          alt="..."
          style={{ height: "30vh" }}
        />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <h6 className="card-text">{category}</h6>
          <p>Rating: {rating}</p>
          <button onClick={handleAddCart} className="btn btn-info">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
