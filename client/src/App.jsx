import { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import { useDispatch, useSelector } from 'react-redux'
import { fetchImagesByCategory, fetchImagesByPage, setCategory } from './store/slices/imagesSlice'
import CategoryModal from './modals/categoryModal'
import ImageModal from './modals/imageModal'
import httpsService from './services/httpsService'
import ImagesGrid from './commponents/ImagesGrid'
import ToolBar from './commponents/ToolBar'

function App() {
  const dispatch = useDispatch();
  const { data, loading, error, category } = useSelector(state => state.images)

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [pageNumber, setPageNumber] = useState(1)

  const handleCategorySelect = (category) => {
    setPageNumber(1);
    dispatch(fetchImagesByCategory(category));
    dispatch(setCategory(category))
  }

  /* server call before render */
  useEffect(() => {
    dispatch(fetchImagesByCategory(category))
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  const prevClick = async () => {
    const prevPage = pageNumber - 1;
    if (prevPage < 1) return; // לא מאפשר לעבור לעמוד שלילי

    setPageNumber(prevPage);
    dispatch(fetchImagesByPage({ category, page: prevPage }))
  };

  const nextClick = async () => {

    const nextPage = pageNumber + 1;

    const res = await httpsService.fetchImagesByPage(category, nextPage);
    if (res.images.length === 0) return; // לא מאפשר לעבור לעמוד ריק

    setPageNumber(nextPage);
    dispatch(fetchImagesByPage({ category, page: nextPage }))

  };

  return (
    <div >
      <header>
        MS-Apps - Home Assignment
      </header>
      <main>
        <h1>Pixabay Images - {category}</h1>

        <ToolBar onPrev={prevClick} onNext={nextClick} onCategory={() => setIsModalOpen(true)} />
        <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSelect={handleCategorySelect}
        />

        <ImagesGrid onSelect={(img) => setSelectedImage(img)} images={data} />
        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          image={selectedImage}
        />
      </main>
    </div>
  )
}

export default App
