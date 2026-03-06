import '../styles/model.css'

export default function ImageModal({ isOpen, onClose, image }) {
    if (!isOpen || !image) return null;

    return (
        <div className="overlay"
            style={{
                backgroundImage: `url(${image.largeImageURL})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backdropFilter: "blur(5px)",
                WebkitBackdropFilter: "blur(5px)",
            }}
        >
            <div className="modal">
                <h2>Image Details</h2>
                <div className="details">
                    <p><strong>ID:</strong> {image.id}</p>
                    <p><strong>Tags:</strong> {image.tags}</p>
                    <p><strong>Views:</strong> {image.views.toLocaleString()}</p>
                    <p><strong>Downloads:</strong> {image.downloads.toLocaleString()}</p>
                    <p><strong>Likes:</strong> {image.likes}</p>
                    <p><strong>Comments:</strong> {image.comments}</p>
                    <p><strong>Collections:</strong> {image.collections}</p>
                    <p><strong>Photographer:</strong> {image.user}</p>
                    <p><strong>User ID:</strong> {image.user_id}</p>
                    <p>
                        <strong>Profile:</strong>{" "}
                        <a href={image.userURL} target="_blank" rel="noreferrer">View photographer</a>
                    </p>
                    <p>
                        <strong>Image Page:</strong>{" "}
                        <a href={image.pageURL} target="_blank" rel="noreferrer">Open in Pixabay</a>
                    </p>
                </div>
                <button onClick={onClose} className="closeButton">Close</button>
            </div>
        </div>
    );
}

const overlay = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: "20px",
};

const modal = {
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: "25px",
    borderRadius: "12px",
    width: "400px",
    maxHeight: "80vh",
    overflowY: "auto",
    textAlign: "left",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
};

const details = {
    lineHeight: "1.6",
};

const button = {
    padding: "10px 20px",
    cursor: "pointer",
    marginTop: "20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
};