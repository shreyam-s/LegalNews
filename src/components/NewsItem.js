import React from "react";

const NewsItem = (props) => {
  let { title, description, imageUrl, newsUrl, author, date, source } = props;

  const fallbackImage = "https://placehold.co/400x200?text=No+Image";

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={imageUrl ? imageUrl : fallbackImage}
        className="card-img-top"
        alt="news"
        style={{ height: "200px", objectFit: "cover" }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = fallbackImage; // if image fails, use fallback
        }}
      />
      <div className="card-body d-flex flex-column">
        <h6>
          <span className="badge bg-danger">{source}</span>
        </h6>
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <p className="card-text">
          <small className="text-muted">
            By {author ? author : "Unknown"} on {new Date(date).toGMTString()}
          </small>
        </p>
        <a
          href={newsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-dark mt-auto"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
