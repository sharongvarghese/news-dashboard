
import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function ArticleCard({ article, onEdit, onDelete }) {

  return (
    <div className="card h-100 border-0 shadow rounded-3">

      <div className="card-body p-3">

        <h5 className="fw-bold mb-3">
          {article.title}
        </h5>

        <p className="text-secondary">
          {article.description || article.desc || "No description available"}
        </p>

        <div className="bg-light rounded p-2 mb-3">

          <p className="mb-1">
            <b>Season:</b> {article.season || "N/A"}
          </p>

          <p className="mb-0">
            <b>Episode:</b> {article.episodeNumber || article.number || "N/A"}
          </p>

        </div>

        <div className="d-flex gap-2">

          <button
            className="btn btn-primary btn-sm"
            onClick={() => onEdit(article)}
          >
            <FaEdit /> Edit
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(article.id)}
          >
            <FaTrash /> Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ArticleCard;
