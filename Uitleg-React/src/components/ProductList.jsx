import Product from "./Product.jsx";

const ProductList = () => {
    return (
        <section>
            <Product
                productName="Fiets"
                price="900"
                description="Gestolen, maar nog zo goed als nieuw"
            />
        </section>
    );
};

export default ProductList;
