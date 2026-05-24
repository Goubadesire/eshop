"use client"

import { useState } from "react"
import { authService } from "@/services/auth.service"
import { useRouter } from "next/navigation"

export default function AdminLogin() {

  const router = useRouter()

  const [ email, setEmail ] = useState<string>('')
  const [ password, setPassword ] = useState<string>('')
  const [ error, seterror ] = useState<string | null>(null)
  const [ isLoading, setIsloading ] = useState<boolean>(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    const { name, value } = e.target
    if(name === 'email') setEmail(value)
    if(name === 'password') setPassword(value)
  }

  const handleSubmit = async (e: React.FormEvent) =>{
    e.preventDefault()

    setIsloading(true)
    seterror(null)

    const resultat = await authService.login(email, password)

    if(!resultat.success){
      
    }
  }

  return (
    <div className='min-h-screen  flex items-center justify-center bg-background p-4'>
      <div className='w-full max-w-md bg-card p-8 rounded-lg border shadow-lg'>
        <form onSubmit={handleSubmit}>

        </form>
      </div>
      
    </div>
  )
}
