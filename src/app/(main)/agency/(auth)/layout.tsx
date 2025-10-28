import Navigation from '@/components/site/navigation'
import React from 'react'

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    
    <div className="h-full flex flex-col gap-60 items-center justify-center">
      <Navigation/>
      {children}
      
    </div>
  )
}

export default AuthLayout
