const URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/images';

const fetchImages = async () => {
    try {
        const response = await fetch(`${URL}`);
        const images = await response.json();
        return images;
    } catch (err) {

        throw new Error('Failed to fetch images');
    }
}

const fetchImagesByCategory = async (category) => {
    try {
        const response = await fetch(`${URL}?category=${category}`);
        const images = await response.json();
        return images;
    } catch (err) {
        throw new Error('Failed to fetch images by category');
    }
}

const fetchImagesByPage = async (category, page) => {
    try {
        const response = await fetch(`${URL}?category=${category}&page=${page}`);
        const images = await response.json();
        return images;
    } catch (err) {
        throw new Error('Failed to fetch images by page');
    }
}

const fetchImagesBySort = async (category, sort) => {
    try {
        const response = await fetch(`${URL}?category=${category}&sort=${sort}`);
        const images = await response.json();
        return images;
    } catch (err) {
        throw new Error('Failed to fetch images by sort');
    }
}



export default { fetchImages, fetchImagesByCategory, fetchImagesByPage, fetchImagesBySort }