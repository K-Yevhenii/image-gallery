import ImageGalleryItem from "./ImageGalleryItem";
import Button from "./Button";

function ImageGallery({ images, canLoadMore, onClickNextPage }) {
  return (
    <div>
      {images.length ? (
        <>
          {images.map((image) => (
            <ImageGalleryItem key={image.id} image={image} />
          ))}
          <Button disabled={!canLoadMore} onClick={onClickNextPage}>
            Load more
          </Button>
        </>
      ) : (
        <p>No images found</p>
      )}
    </div>
  );
}

export default ImageGallery;
