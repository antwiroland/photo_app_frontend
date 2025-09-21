import { useState, useEffect } from "react"
import ImageCard from "@/components/ImageCard"
import { Button } from "@/components/ui/button"
import Placeholder from "../assets/image.png"

const Home = () => {
  const [images, setImages] = useState<any[]>([])

  // Fetch gallery
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BASE_URL}/gallery`)
      .then((res) => res.json())
      .then(setImages)
  }, [])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append("file", file)
    formData.append("description", "My test image") // TODO: replace with user input field

    await fetch(`${import.meta.env.VITE_BASE_URL}/upload`, {
      method: "POST",
      body: formData,
    })

    // Refresh gallery
    const updated = await fetch(`${import.meta.env.VITE_BASE_URL}/gallery`).then(
      (res) => res.json()
    )
    setImages(updated)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold">Photo Gallery</h1>

      <div className="grid grid-cols-2 gap-4">
        {images.length > 0 ? (
          images.map((img, i) => (
            <ImageCard key={i} url={img.presigned_url} name={img.description} />
          ))
        ) : (
          <ImageCard url={Placeholder} name="No uploads yet" />
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="fileInput"
      />
      <label htmlFor="fileInput">
        <Button className="bg-orange-500 text-white hover:bg-orange-600">
          Upload
        </Button>
      </label>
    </div>
  )
}

export default Home
