import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://api.sampleapis.com/futurama/episodes";

// Fetch articles
export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles",
  async () => {
    const response = await axios.get(API_URL);
    console.log(response.data);
    const data = response.data;
    return data.slice(0, 10);
  },
);

const initialState = {
  articles: [],
  loading: false,
  error: "",
};

const articleSlice = createSlice({
  name: "articles",
  initialState,

  reducers: {
    // Add article
    addArticle: (state, action) => {
      state.articles.push(action.payload);
    },

    // Delete article
    deleteArticle: (state, action) => {
      state.articles = state.articles.filter(
        (item) => item.id !== action.payload,
      );
    },

    // Update article
    updateArticle: (state, action) => {
      const index = state.articles.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.articles[index] = action.payload;
      }
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchArticles.pending, (state) => {
      state.loading = true;
      state.error = "";
    });

    builder.addCase(fetchArticles.fulfilled, (state, action) => {
      state.loading = false;
      state.articles = action.payload;
    });

    builder.addCase(fetchArticles.rejected, (state) => {
      state.loading = false;
      state.error = "Something went wrong!";
    });
  },
});

export const { addArticle, deleteArticle, updateArticle } =
  articleSlice.actions;

export default articleSlice.reducer;
