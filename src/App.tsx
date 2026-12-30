import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/layouts/SiteLayout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Services from '@/pages/Services'
import ServiceDetail from '@/pages/ServiceDetail'
import Products from '@/pages/Products'
import Research from '@/pages/Research'
import Technology from '@/pages/Technology'
import TechnologyDetail from '@/pages/TechnologyDetail'
import ProductDetail from '@/pages/ProductDetail'
import Solutions from '@/pages/Solutions'
import SolutionDetail from '@/pages/SolutionDetail'
import Training from '@/pages/Training'
import News from '@/pages/News'
import NewsArticle from '@/pages/NewsArticle'
import Careers from '@/pages/Careers'
import JobDetail from '@/pages/JobDetail'
import InternshipSchedule from '@/pages/InternshipSchedule'
import Contact from '@/pages/Contact'
import Legal from '@/pages/Legal'
import NotFound from '@/pages/NotFound'
import Admin from '@/pages/Admin'
import { legalPages } from '@/data/legal'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="products" element={<Products />} />
        <Route path="research" element={<Research />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="technology" element={<Technology />} />
        <Route path="technology/:slug" element={<TechnologyDetail />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="solutions/:slug" element={<SolutionDetail />} />
        <Route path="training" element={<Training />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<NewsArticle />} />
        <Route path="industries" element={<Navigate to="/solutions" replace />} />
        <Route path="careers" element={<Careers />} />
        <Route path="careers/:slug" element={<JobDetail />} />
        <Route path="careers/:slug/schedule" element={<InternshipSchedule />} />
        <Route path="contact" element={<Contact />} />
        {legalPages.map((p) => <Route key={p.path} path={p.path.slice(1)} element={<Legal />} />)}
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
