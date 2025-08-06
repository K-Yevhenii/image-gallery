function ImageGalleryItem({ image }) {
  return (
    <a href={image.largeImageURL}>
      <div className="photo-card">
        <img
          src={image.webformatURL}
          alt={image.tags}
          loading="lazy"
          width={image.webformatWidth}
          height={image.webformatHeight}
        />
        <div className="info">
          <p className="info-item">
            <b>{image.likes} Likes</b>
          </p>
          <p className="info-item">
            <b>{image.views} Views</b>
          </p>
          <p className="info-item">
            <b>{image.comments} Comments</b>
          </p>
          <p className="info-item">
            <b>{image.downloads} Downloads</b>
          </p>
        </div>
      </div>
    </a>
  );
}

export default ImageGalleryItem;
