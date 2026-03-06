
const categories = [
    "animals",
    "nature",
    "sports",
    "business",
    "technology",
    "food",
    "travel",
    "people",
    "health"
];

export default function CategoryModal({ isOpen, onClose, onSelect }) {
    if (!isOpen) return null;
    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <h2>Select a Category</h2>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => {
                                onSelect(cat);
                                onClose();
                            }}
                            style={buttonStyle}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <button onClick={onClose} style={{ marginTop: "20px" }}>Close</button>
            </div>
        </div>
    );
}


const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
};

const modalStyle = {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    textAlign: "center"
};

const buttonStyle = {
    padding: "10px",
    cursor: "pointer"
};