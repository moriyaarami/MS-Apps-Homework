export default function ImageCard({ image, onSelect }) {
    return (
        <div key={image.id}>
            <img
                key={image.id}
                src={image.webformatURL}
                alt={image.tags}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                onClick={() => onSelect(image)}
            />

        </div>
    )

}