import {FunctionComponent} from 'react'

interface FooterProps {
  year: string
}

const Footer: FunctionComponent<FooterProps> = ({year}) => {
  return <p className="text-center py-8 border-t-1 border-slate-500">&copy;&nbsp;Copyright&nbsp;{year}</p>
}

export default Footer
