import React, { useRef, useState } from 'react'
import funny from '../../assets/funny.mp4'

const Prank = () => {
  const videoRef = useRef(null)
  const [showVideo, setShowVideo] = useState(false)

  const handleClick = () => {
    setShowVideo(true)
    setTimeout(() => {
      videoRef.current?.play()
    }, 100)
  }

  return (
    <>
      <section>
        <div className="container mx-auto px-4">
          <div className="flex justify-center py-10">
            <div className="flex flex-col gap-10 items-center w-full">

              <div className="pb-[50px] w-full">
                <h1 className="text-[32px] md:text-[40px] font-bold text-center w-full max-w-[452px] mx-auto">
                  NUMBER TO FULL INFO
                </h1>
              </div>

              <div className="border border-black rounded-sm py-[15px] px-3 w-full max-w-[452px]">
                <input
                  type="text"
                  placeholder="Enter your number"
                  className="w-full text-center outline-none"
                />
              </div>

              <div className="text-center">
                <button
                  onClick={handleClick}
                  className="px-6 py-2 bg-black text-white rounded"
                >
                  Click
                </button>
              </div>

              {showVideo && (
                <video
                  ref={videoRef}
                  src={funny}
                  controls
                  className="w-full max-w-[452px] mx-auto py-[15px]"
                />
              )}

            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Prank
