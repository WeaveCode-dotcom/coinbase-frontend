import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StockPerps from './components/StockPerps'
import ExploreAssets from './components/ExploreAssets'
import AdvancedTools from './components/AdvancedTools'
import ZeroFees from './components/ZeroFees'
import BaseApp from './components/BaseApp'
import LearnSection from './components/LearnSection'
import CTASection from './components/CTASection'
import Disclaimer from './components/Disclaimer'
import Footer from './components/Footer'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import AccountType from './pages/AccountType'
import Cryptocurrencies from './pages/Cryptocurrencies'
import Profile from './pages/Profile'
import AddCrypto from './pages/AddCrypto'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <StockPerps />
      <ExploreAssets />
      <AdvancedTools />
      <ZeroFees />
      <BaseApp />
      <LearnSection />
      <CTASection />
      <Disclaimer />
      <Footer />
    </>
  )
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signup/account-type" element={<AccountType />} />
        <Route path="/cryptocurrencies" element={<Cryptocurrencies />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/add-crypto" element={<ProtectedRoute><AddCrypto /></ProtectedRoute>} />
      </Routes>
    </div>
  )
}

export default App
