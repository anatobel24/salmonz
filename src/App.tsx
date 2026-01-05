import { Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import RollList from './components/RollList';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Profile from './components/Profile';
import OrderPage from './components/OrderPage';
import './App.css'

function App() {
  const { user, isLoading, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            {user && (
              <>
                <Link to="/profile" className="hover:underline">Profile</Link>
                <Link to="/order" className="hover:underline">Order</Link>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <span>Loading...</span>
            ) : user ? (
              <>
                <span>Hello, {user.name || user.email}!</span>
                <button
                  onClick={() => {
                    logout();
                  }}
                  className="bg-red-500 hover:bg-red-700 text-white py-1 px-3 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:underline">Login</Link>
                <Link to="/register" className="hover:underline">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="container mx-auto py-8 px-4">
        <Routes>
          <Route path="/" element={<RollList />} />
          <Route path="/about" element={
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">About Page</h2>
              <p className="text-gray-600 mb-4">This is the about page, demonstrating React Router functionality.</p>
              <p className="text-gray-600">Tailwind CSS is used for styling this page.</p>
            </div>
          } />
          <Route path="/contact" element={
            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Contact Page</h2>
              <p className="text-gray-600 mb-4">This is the contact page, demonstrating React Router functionality.</p>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2" htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  Send
                </button>
              </form>
            </div>
          } />
          <Route path="/login" element={
            <div className="flex justify-center items-center min-h-[70vh]">
              <LoginForm />
            </div>
          } />
          <Route path="/register" element={
            <div className="flex justify-center items-center min-h-[70vh]">
              <RegisterForm />
            </div>
          } />
          <Route path="/profile" element={
            <div className="flex justify-center items-center min-h-[70vh]">
              <Profile />
            </div>
          } />
          <Route path="/order" element={
            <div className="flex justify-center items-center min-h-[70vh]">
              <OrderPage />
            </div>
          } />
        </Routes>
      </div>
    </div>
  )
}

export default App
