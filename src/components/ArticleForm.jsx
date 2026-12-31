import React, { useState, useEffect } from "react";

function ArticleForm({ onSubmit, edit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [season, setSeason] = useState("");
  const [episodeNumber, setEpisodeNumber] = useState("");

  useEffect(() => {
    if (edit) {
      setTitle(edit.title || "");
      setDescription(edit.description || edit.desc || "");
      setSeason(edit.season || "");
      setEpisodeNumber(edit.episodeNumber || edit.number || "");
    } else {
      setTitle("");
      setDescription("");
      setSeason("");
      setEpisodeNumber("");
    }
  }, [edit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      title: title,
      description: description,
      season: season,
      episodeNumber: episodeNumber,
    };

    onSubmit(data);

    setTitle("");
    setDescription("");
    setSeason("");
    setEpisodeNumber("");
  };

  return (
    <div className="card border-0 shadow rounded-4">
      <div className="card-body p-4 p-md-5">
        <h4 className="fw-bold mb-2">
          {edit ? "Update Article" : "Create New Article"}
        </h4>

        <p className="text-secondary mb-4">Enter the article details below.</p>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Article Title</label>

            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter article title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>

            <textarea
              className="form-control"
              rows="4"
              placeholder="Write article description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          {/* Season and Episode */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Season</label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter season"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Episode Number</label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter episode number"
                value={episodeNumber}
                onChange={(e) => setEpisodeNumber(e.target.value)}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-primary px-4">
              {edit ? "Update Article" : "Add Article"}
            </button>

            {edit && (
              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ArticleForm;
