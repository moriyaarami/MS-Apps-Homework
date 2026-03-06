import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

/* async thunk= server call */
export const fetchImagesByCategory = createAsyncThunk('images/fetchByCategory',
    async (category) => {
        const res = await axios.get(`http://localhost:4000/api/images?category=${category}`)
        return res.data.images
    }
)
// imagesSlice.js
export const fetchImagesByPage = createAsyncThunk(
    "images/fetchByPage",
    async ({ category, page }) => {
        const res = await axios.get(
            `http://localhost:4000/api/images?category=${category}&page=${page}`
        );
        return res.data.images; // מחזיר את התמונות של העמוד
    }
);
const imagesSlice = createSlice({
    name: 'images',
    initialState: {
        data: [],
        loading: false,
        error: null,
        category: 'nature',
    },
    reducers: {
        setCategory: (state, action) => {
            state.category = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchImagesByCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchImagesByCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchImagesByCategory.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch images";
            })
            // pagination
            .addCase(fetchImagesByPage.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchImagesByPage.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload; // עדכון ה־UI עם העמוד החדש
            })
            .addCase(fetchImagesByPage.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch page images";
            });
    }
})

export const { setCategory } = imagesSlice.actions
export default imagesSlice.reducer

