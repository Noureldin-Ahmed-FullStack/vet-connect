"use client";
import { faPaw } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useUser } from './UserProvider';

export default function WelcomeHeader() {
  const { user } = useUser();
  const username = user?.name || "Guest";
  return (
    <h1 className="text-[#386D91] dark:text-zinc-300 text-[2rem] font-extrabold mb-5">Welcome, <span className='capitalize'>{username}</span>! <FontAwesomeIcon icon={faPaw} className="rotate-12" size={"lg"}/></h1>
  )
}
