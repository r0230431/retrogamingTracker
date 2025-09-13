import {FunctionComponent} from 'react'
import {Outlet, Route, Routes} from 'react-router-dom'
import HomePage from '../pages/home/homePage.tsx'
import GameDetailsPage from '../pages/home/details/gameDetailsPage.tsx'
import GamesTrackerPage from '../pages/gamestracker/gamesTrackerPage.tsx'
import PageNotFound from '../pages/404/pageNotFound.tsx'
import ContactPage from '../pages/contact/contactPage.tsx'
import gameData from '../data/games.json'

const Routing: FunctionComponent = () => {
  return (
    <Routes>
      <Route path={'/'} element={<Outlet />}>
        <Route index element={<HomePage games={gameData} />} />
        <Route path={':id'} element={<GameDetailsPage />} />
      </Route>
      <Route path={'/gamestracker'} element={<GamesTrackerPage />} />
      <Route path={'/contact'} element={<ContactPage />} />
      <Route path={'*'} element={<PageNotFound />} />
    </Routes>
  )
}

export default Routing
