import {FunctionComponent} from 'react'
import {Navigate} from 'react-router-dom'
import useCountDown from '../../hooks/useCountDown.ts'

const PageNotFound: FunctionComponent = () => {
  const countDown = useCountDown(5)

  if (countDown === 0) {
    return <Navigate to={'/'} />
  }

  return (
    <div className="h-screen bg-cover bg-center bg-no-repeat bg-scroll bg-[url('/src/assets/gameover.jpg')]">
      <div className="container mx-auto">
        <h1 className="text-white text-center text-6xl font-extrabold py-16 font-mono">Error 404 - Page Not Found</h1>
        <p className="text-white text-center">
          You will be redirected to the Homepage in <span className="text-primary font-bold">{countDown}</span> seconds.
        </p>
      </div>
    </div>
  )
}

export default PageNotFound
