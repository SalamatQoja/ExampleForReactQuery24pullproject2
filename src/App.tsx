import { Route, Routes } from 'react-router';
import './index.css';
import ContributosPage from './page/Contributors';
import { MainPage } from './page/MainPage';
import { FeatureProject } from './page/Featured';
import { OrganisationslistPage } from './page/OrganizListPage';
import ProjectsPage from './page/Project';
import { UsersPage } from './page/UsersPage';


function App() {

  return (
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/project' element={<ProjectsPage />} />
      <Route path='/users' element={<UsersPage />} />
      <Route path='/contribotus' element={<ContributosPage />} />
      <Route path='/feature' element={<FeatureProject />} />
      <Route path='/organizationslist' element={<OrganisationslistPage />} />
    </Routes>
  )
}

export default App
