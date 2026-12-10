import { YouTubeEmbed } from "@next/third-parties/google"

type Props = {
  trailerKey: string
  movie: Movie
}

export const Trailer = ({trailerKey, movie}: Props) => {
  return (
    <div className='p-6 h-auto w-full space-y-3'>
        <div>{`${movie.title} - Official Trailer`}</div>
        <div className='w-full h-57.5 rounded-lg'>
          <YouTubeEmbed videoid={trailerKey} params="rel=0"/>
        </div>
    </div>
  )
}
