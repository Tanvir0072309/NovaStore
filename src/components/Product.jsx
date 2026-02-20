export function Product({ addToCart }) {
    return (
        <section className="section">
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
                Trending Products
            </h2>

            <div className="product-grid">

                <div className="product">
                    <img src="https://picsum.photos/400?1" alt="UltraPods Pro" />
                    <h4>UltraPods Pro</h4>
                    <p className="price">₹4,499</p>
                    <button className="btn-main" style={{ width: "100%" }} onClick={addToCart}>
                        Add to Cart
                    </button>
                </div>

                <div className="product">
                    <img src="https://picsum.photos/400?2" alt="Smart Watch" />
                    <h4>Smart Watch</h4>
                    <p className="price">₹8,999</p>
                    <button className="btn-main" style={{ width: "100%" }} onClick={addToCart}>
                        Add to Cart
                    </button>
                </div>

                <div className="product">
                    <img src="https://picsum.photos/400?3" alt="Mechanical Keyboard" />
                    <h4>Mechanical Keyboard</h4>
                    <p className="price">₹3,299</p>
                    <button className="btn-main" style={{ width: "100%" }} onClick={addToCart}>
                        Add to Cart
                    </button>
                </div>

                <div className="product">
                    <img src="https://picsum.photos/400?4" alt="Gaming Mouse" />
                    <h4>Gaming Mouse</h4>
                    <p className="price">₹1,599</p>
                    <button className="btn-main" style={{ width: "100%" }} onClick={addToCart}>
                        Add to Cart
                    </button>
                </div>

            </div>
        </section>
    )
}