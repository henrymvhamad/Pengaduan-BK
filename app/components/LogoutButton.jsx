"use client"

import { signOut } from "next-auth/react"

export default function LogoutButton() {
    return(
         <button 
            onClick={() => signOut({ callbackUrl: "/login" })} 
            className="cursor-pointer text-red-500"
        >
            Logout
        </button>
    )
}