import Product from "./Product";

function ProductTab() {
    let styles = {
        display:"flex",
        flexWrap:"wrap",
    }
    return (
        <div style={styles}>
            <Product title="Logitech" idx={0} />
            <Product title="Apple" idx={1} />
            <Product title="Zebronic" idx={2} />
            <Product title="Petronix" idx={3} />
        </div>
    );
}

export default ProductTab;