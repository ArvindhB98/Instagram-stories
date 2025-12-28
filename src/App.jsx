import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [stories, setStories] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetch("/stories.json").then((res) => res.json()).then((data) => setStories(data)).catch(err => console.error(err));
  }, [])

  const openStory = (index) => {
    console.log("opened")
    setCurrentIndex(index)
    setIsOpen(true)
    setIsLoading(true)
  }

  const prevStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  const nextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((next) => next + 1)
    } else {
      setIsOpen(false)
      setCurrentIndex(0)
    }
  }

  useEffect(() => {
    if (!isOpen) return

    const timer = setTimeout(() => {
      nextStory()
    }, 5000)


    return () => clearTimeout(timer)

  }, [currentIndex, isOpen])

  return (
    <>
      <div className='app'>
        <h2 className='title'>Instagram Stories</h2>

        <div className='story-list'>
          {
            stories?.map((story, index) => {
              return (
                <div key={story.id} className='story-thumb' onClick={() => openStory(index)}>
                  <img src={story.image} alt='' />
                </div>
              )

            })
          }
        </div>

        {
          isOpen && (
            <div className='view'>
              <div className='tap left' onClick={prevStory}></div>
              <div className='tap right' onClick={nextStory}></div>
              <img src={stories[currentIndex]?.image} alt='' style={{ display: isLoading ? "none" : "block" }} onLoad={() => setIsLoading(false)} />
              {isLoading && <div className='loader'>Loading...</div>}
            </div>
          )
        }
      </div>
    </>
  )
}

export default App
