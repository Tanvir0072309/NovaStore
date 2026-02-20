import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Product } from "./components/Product";
import { Brand } from "./components/Brand";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useState } from "react";

function App() {
    const [cartCount, setCartCount] = useState(0);
    const addToCart = () => {
        setCartCount(cartCount + 1);
    }
    return (
        <>
            <Nav cartCount={cartCount} />
            <Hero />
            <About />
            <Services />
            <Product addToCart={addToCart} />
            <Brand />
            <Contact />
            <Footer />
        </>
    );
}

export default App;