
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

import "./App.css";

function App() {

    // State for form submission
    const [message, setMessage] = useState("");

    // Dynamic card data
    const products = [
        {
            id: 1,
            title: "Laptop",
            description: "Powerful laptop for development.",
            image: "https://placehold.co/300x180?text=Laptop",
            price: 55000
        },
        {
            id: 2,
            title: "Smartphone",
            description: "Latest smartphone with modern features.",
            image: "https://placehold.co/300x180?text=Phone",
            price: 25000
        },
        {
            id: 3,
            title: "Headphones",
            description: "Wireless headphones with clear sound.",
            image: "https://placehold.co/300x180?text=Headphones",
            price: 2000
        }
    ];

    const navLinks = [
        { name: "Home", url: "#home" },
        { name: "Products", url: "#products" },
        { name: "Contact", url: "#contact" }
    ];

    const socialLinks = [
        { name: "GitHub", url: "https://github.com" },
        { name: "LinkedIn", url: "https://linkedin.com" }
    ];

    // Handle form submission
    function handleFormSubmit(data) {
        setMessage(`Welcome ${data.name}! Your form was submitted.`);
    }

    // Button click handler
    function handleClick() {
        alert("Button clicked successfully!");
    }

    return (
        <>
            <Header
                logo="MyWebsite"
                links={navLinks}
            />

            <main>
                <section className="hero" id="home">
                    <h1>Welcome to My React Website</h1>
                    <p>Learning reusable React components.</p>

                    <Button
                        text="Click Me"
                        color="blue"
                        onClick={handleClick}
                    />
                </section>

                <section className="products" id="products">
                    <h2>Our Products</h2>

                    <div className="card-container">
                        {products.map((product) => (
                            <Card
                                key={product.id}
                                title={product.title}
                                description={product.description}
                                image={product.image}
                                price={product.price}
                            />
                        ))}
                    </div>
                </section>

                <section className="contact" id="contact">
                    <Form onSubmit={handleFormSubmit} />

                    {message && (
                        <p className="success-message">{message}</p>
                    )}
                </section>
            </main>

            <Footer
                company="MyWebsite"
                year={2026}
                socialLinks={socialLinks}
            />
        </>
    );
}

export default App;
