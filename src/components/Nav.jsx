export function Nav({ cartCount }) {
    return (
        <nav>
            <div class="logo">NovaStore</div>
            <div class="nav-links">
                <a href="#">Home</a>
                <a href="#">Shop</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
            </div>
            <button class="cart-btn">Cart ({cartCount})</button>
        </nav>
    )
}