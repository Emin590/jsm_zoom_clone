import { ChildProcess } from 'child_process'
import React, { Children, ReactNode } from 'react'

const RootLayout = ({ children }: {children : ReactNode}) => {
  return (
    <main>
        
        {children}
        
    </main>
  )
}

export default RootLayout