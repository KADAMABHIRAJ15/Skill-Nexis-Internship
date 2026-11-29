
import { useState } from "react";

function Form({ onSubmit }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        onSubmit({ name, email });

        setName("");
        setEmail("");
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Registration Form</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <button type="submit">Submit</button>
        </form>
    );
}

export default Form;
