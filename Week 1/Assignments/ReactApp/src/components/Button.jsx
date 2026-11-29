
function Button({ text, color = "blue", onClick, disabled = false }) {
    return (
        <button
            className={`custom-btn ${color}`}
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    );
}

export default Button;
