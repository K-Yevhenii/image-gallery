import SearchBar from "./components/SearchBar";
import ImageGalleryItem from "./components/ImageGalleryItem";
import { useState, useEffect } from "react";
import axios from "axios";
import ImageGallery from "./components/ImageGallery";

const API_KEY = "50147129-6157c9390204a79bca0017f28";
const IMAGE_API_URL = "https://pixabay.com/api/";
const IMAGES_PER_PAGE = 10;

function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [totalImagesCount, setTotalImagesCount] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function searchImages() {
      const params = {
        key: API_KEY,
        q: query,
        image_type: "photo",
        orientation: "horizontal",
        safesearch: true,
        per_page: IMAGES_PER_PAGE,
        page,
      };

      const response = await axios.get(IMAGE_API_URL, {
        params,
      });

      setImages((prev) =>
        page === 1 ? response.data.hits : [...prev, ...response.data.hits]
      );
      setTotalImagesCount(response.data.totalHits);
    }

    if (query) {
      searchImages();
    }
  }, [query, page]);

  const hasNextPage = totalImagesCount > (page + 1) * IMAGES_PER_PAGE;
  const handleChangeInput = (event) => {
    setQuery(event.target.value);
    setPage(1);
    setImages([]);
  };
  return (
    <div className="container">
      <SearchBar onChange={handleChangeInput} value={query} />
      <div className="gallery">
        <ImageGallery
          images={images}
          canLoadMore={hasNextPage}
          onClickNextPage={() => setPage((prev) => prev + 1)}
        />
      </div>
    </div>
  );
}

export default App;
