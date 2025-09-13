import {useEffect, useState} from 'react'

const useCountDown = (start: number) => {
  const [countDown, setCountDown] = useState(start)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountDown(countDown => {
        if (countDown > 0) {
          return countDown - 0.5
        } else {
          clearInterval(timer)
          return 0
        }
      })
    }, 1000)
  }, [])

  return countDown
}

export default useCountDown
