import {Dispatch, SetStateAction, useRef, useState} from 'react'

type UseDebouncedStateResult<T> = [T, Dispatch<SetStateAction<T>>, T]

const useDebouncedState = <T>(defaultValue: T, debounceTime: number): UseDebouncedStateResult<T> => {
  const [inputValue, setInputValue] = useState<T>(defaultValue)
  const [debouncedValue, setDebouncedValue] = useState<T>(defaultValue)
  const timeoutId = useRef<number | null>(null)

  const timeoutFinishedHandler = (setStateAction: SetStateAction<T>) => {
    timeoutId.current = null
    setDebouncedValue(setStateAction)
  }

  const updateValue: Dispatch<SetStateAction<T>> = setStateAction => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current)
    }

    setInputValue(setStateAction)

    timeoutId.current = window.setTimeout(() => timeoutFinishedHandler(setStateAction), debounceTime)
  }

  return [inputValue, updateValue, debouncedValue]
}

export default useDebouncedState
