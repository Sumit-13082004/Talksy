import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import CallPage from './pages/CallPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import toast, { Toaster } from "react-hot-toast";
import { useQuery } from '@tanstack/react-query'
import { axiosInstance } from './lib/axios.js'
import { useAuthUser } from './hooks/useAuthUser.js'
import PageLoader from './component/PageLoader.jsx'
import Layout from './component/Layout.jsx'
import { useThemeStore } from './store/useThemeStore.js'

const App = () => {
  const { data: authData, isLoading, error } = useAuthUser();

  const authUser = authData?.user;
  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnboarded;
  // console.log(isOnboarded);

  const { theme, setTheme } = useThemeStore();

  if (isLoading) return <div><PageLoader /></div>;



  return (
    <div className='h-screen' data-theme={theme}>
      <Routes>
        <Route path='/' element={isAuthenticated && isOnboarded ? (
          <Layout showSidebar={true}>
            <HomePage />
          </Layout>
        ) : (
          <Navigate to={isAuthenticated ? '/onboarding' : '/login'} />
        )} />
        <Route path='/signup' element={!isAuthenticated ? <SignUpPage /> : <Navigate to={isOnboarded ? '/' : '/onboarding'} />} />
        <Route path='/login' element={!isAuthenticated ? <LoginPage /> : <Navigate to={isOnboarded ? '/' : '/onboarding'} />} />
        <Route path='/notifications' element={authUser ? <NotificationsPage /> : <Navigate to='/login' />} />
        <Route path='/call' element={authUser ? <CallPage /> : <Navigate to='/login' />} />
        <Route path='/chat' element={authUser ? <ChatPage /> : <Navigate to='/login' />} />
        <Route path='/onboarding' element={isAuthenticated ? (
          !isOnboarded ? <OnboardingPage /> : <Navigate to='/' />
        ) : (
          <Navigate to='/login' />
        )} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App