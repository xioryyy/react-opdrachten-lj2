const Product = ({ productName, price, description }) => {
    return (
        <section>
            <h2>{productName}</h2>
            <h3>{price}</h3>
            <p>{description}</p>
            <button type="button">Bekijk product</button>
        </section>
    );
};

export default Product;