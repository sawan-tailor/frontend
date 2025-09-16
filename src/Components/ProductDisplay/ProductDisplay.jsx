import React, { useContext } from "react";
import "./ProductDisplay.css";
import star from "../../assets/star.png";
import star_haff from "../../assets/star_haff.png";
import { ShopContext } from "../../Context/ShopContext";
const ProductDisplay = (props) => {
  const { product } = props;
  const {addTocart} = useContext(ShopContext);

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product?.image} alt=""   />
          <img src={product?.image} alt=""  />
          <img src={product?.image} alt=""  />
          
        </div>
        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={product.image}
            alt=""
            height="300px"
          />
        </div>
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star} alt="" height="20px" />
          <img src={star_haff} alt="" height="20px" />
          <p>(130)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="product-right-price-old">${product.old_price}</div>
          <div className="product-right-price-new">${product.new_price}</div>
        </div>
        <div className="productdisplay-right-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
          consequuntur veritatis tempora ad, earum laboriosam id ut dolore
          asperiores, culpa voluptas magni iusto autem quidem perspiciatis quos?
          Eos, pariatur. Cumque.
        </div>

        <div className="productdisplay-right-size">
          <h1>Select Size :</h1>
          <div className="productdisplay-right-size">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXl</div>
          </div>
        </div>
        <button onClick={() => {addTocart(product.id)}}>ADD TO CART</button>
        <div className="productdisplay-right-category">
          <span>
            Category: <span>Women , T-Shirt, Crop Top</span>
          </span>
        </div>
        <div className="productdisplay-right-category">
          <span>
            Tags: <span>Modern , Latest, Trend Shorts</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
