import {FunctionComponent} from 'react'

const Banner: FunctionComponent = () => {
  /*return <img className="w-screen md:h-[32rem] mb-20" src={imageUrl} alt={altDescription} />*/
  return (
    <div className="mb-14 bg-cover bg-center bg-no-repeat bg-[url('/src/assets/retrogaming.jpg')]">
      <h1 className="text-white text-center text-7xl font-mono font-extrabold break-words py-20">Retro gaming</h1>
    </div>
  )
}

export default Banner
