import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchArticles,
  addArticle,
  deleteArticle,
  updateArticle,
} from "../redux/articleSlice";
import Navbar from "../components/Navbar";
import ArticleCard from "../components/ArticleCard";
import ArticleForm from "../components/ArticleForm";
import SearchBar from "../components/SearchBar";
import { ToastContainer, toast } from "react-toastify";

function Home() {
  const dispatch = useDispatch();

  const { articles, loading, error } = useSelector((state) => state.articles);

  const [search, setSearch] = useState("");
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    dispatch(fetchArticles());
  }, [dispatch]);

  const handleSubmit = (data) => {
    if (edit) {
      dispatch(
        updateArticle({
          ...edit,
          ...data,
        }),
      );
      toast.success("Article updated successfully!");
      setEdit(null);
    } else {
      dispatch(
        addArticle({
          id: Date.now(),
          ...data,
        }),
      );
      toast.success("Article added successfully!");
    }
  };

  // Delete article
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      dispatch(deleteArticle(id));
      toast.warning("Article deleted successfully");
    }
  };

  // Search article
  const filteredArticles = articles.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <span className="badge bg-primary mb-3">NEWS & ARTICLES</span>

              <h1 className="display-5 fw-bold text-dark">
                Stay Updated With The Latest Stories
              </h1>

              <p className="text-secondary mt-3">
                Discover interesting articles, explore new stories and manage
                your articles easily in one place.
              </p>

              <a href="#articles" className="btn btn-primary me-2 mt-3">
                Explore Articles
              </a>

              <a href="#form" className="btn btn-outline-primary mt-3">
                Add Article
              </a>
            </div>

            <div className="col-md-6">
              <div className="row g-3">
                <div className="col-12">
                  <img
                    src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900"
                    className="img-fluid rounded-4 w-100"
                    alt="News newspaper"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="container py-5" id="articles">
        <h2 className="fw-bold mb-3">Latest Articles</h2>

        <p>Total Articles: {articles.length}</p>

        <SearchBar search={search} setSearch={setSearch} />

        {loading && <h5>Loading articles...</h5>}

        {error && <p className="text-danger">{error}</p>}

        {!loading && !error && (
          <div className="row g-4">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((item) => (
                <div className="col-md-4" key={item.id}>
                  <ArticleCard
                    article={item}
                    onEdit={setEdit}
                    onDelete={handleDelete}
                  />
                </div>
              ))
            ) : (
              <h5>No articles found!</h5>
            )}
          </div>
        )}
      </section>

      {/* Add Article */}
      <section className="container py-5" id="form">
        <h2 className="text-center fw-bold mb-4">Add New Article</h2>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <ArticleForm
              onSubmit={handleSubmit}
              edit={null}
              onCancel={() => {}}
            />
          </div>
        </div>
      </section>

      {/* Edit Modal */}
      {edit && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Article</h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEdit(null)}
                ></button>
              </div>

              <div className="modal-body">
                <ArticleForm
                  edit={edit}
                  onSubmit={handleSubmit}
                  onCancel={() => setEdit(null)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default Home;
