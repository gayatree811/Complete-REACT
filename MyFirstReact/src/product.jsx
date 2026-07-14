import "./Product.css";
import Price from "./Price"; // or "./price" if your file is named price.jsx

function Product({ title, idx }) {
    let oldPrices = ["12", "23", "232", "341"];
    let newPrices = ["17", "89", "837", "231"];
    let description = ["very nice","effective " , "designed fit","wireless"]
  console.log(idx);
    console.log(description[idx]);
    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{description[idx]}</p>

            <Price
                oldPrices={oldPrices[idx]}
                newPrices={newPrices[idx]}
            />
        </div>
    );
}

export default Product;

