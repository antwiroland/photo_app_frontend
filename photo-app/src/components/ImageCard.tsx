import { AspectRatio } from "./ui/aspect-ratio"

type Props = {
  url: string
  name: string
}

const ImageCard = ({ url, name }: Props) => {
  return (
    <div className="w-full">
      <AspectRatio ratio={16 / 9} className="bg-gray-100 rounded-md overflow-hidden">
        <img 
          src={url} 
          alt={name} 
          className="w-full h-full object-cover" 
        />
      </AspectRatio>
    </div>
  )
}

export default ImageCard
