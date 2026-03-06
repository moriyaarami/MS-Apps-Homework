const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', async (req, res) => {

    try {
        const category = req.query.category || "nature";
        let order = "popular";
        const sort = req.query.sort || "id";

        if (sort === "date") {
            order = "latest";
        }

        const response = await axios.get(`https://pixabay.com/api/?key=25540812-faf2b76d586c1787d2dd02736&q=${category}&order=${order}`);

        const images = response.data.hits;

        const page = parseInt(req.query.page) || 1;
        let processedImages = [...images];

        /* sorting */
        if (sort === "id") {
            processedImages.sort((a, b) => a.id - b.id);
        }

        /* pagination */
        const pageSize = 9;
        const startIndex = (page - 1) * pageSize;
        const paginatedImages = processedImages.slice(startIndex, startIndex + pageSize);

        res.status(200).send({
            category,
            page,
            images: paginatedImages
        })

    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch images' });
    }
})

module.exports = router;