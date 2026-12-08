import ImagePlaceholder from './ImagePlaceholder'
import { NOT_AVAILABLE } from '../data/content'

export default function ProjectImage({ image, fit = 'cover', className = '', emptyLabel = NOT_AVAILABLE }) {
  if (!image) return <ImagePlaceholder label={emptyLabel} className={className} />

  return (
    <div className={`overflow-hidden bg-neutral-100 ${className}`}>
      <img
        src={image.src}
        alt={image.caption}
        loading="lazy"
        className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
      />
    </div>
  )
}
