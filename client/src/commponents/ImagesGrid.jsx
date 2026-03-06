import ImageModal from "../modals/imageModal";
import ImageCard from "./ImageCard";

export default function ImagesGrid({ onSelect, images }) {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '15px',
                marginTop: '20px',
            }}
        >
            {images.map((img) => (
                <ImageCard key={img.id} image={img} onSelect={onSelect} />
            ))}

        </div>
    )
};