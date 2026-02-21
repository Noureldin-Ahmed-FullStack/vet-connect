import { faPaw } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-900">
      <main className="flex min-h-screen w-full flex-col items-center justify-center py-5 px-5 sm:px-16 bg-white dark:bg-zinc-900 @container sm:items-start transition-colors duration-300">
        <h1 className="text-[#386D91] dark:text-zinc-300 text-[2rem] font-extrabold mb-5">Welcome, Ali Kassab! <FontAwesomeIcon icon={faPaw} className="rotate-12" size={"lg"}/></h1>
        <div className="flex flex-col w-full items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-4 w-full">
            <div className="w-full flex flex-col bg-[#DCEFFA] dark:bg-zinc-800 text-sky-950 dark:text-sky-50 font-bold text-md rounded-[2rem]">
              <div className="p-4 grow flex flex-col">
                <p className="dark:text-sky-50">Upcoming Appointment</p>
                <div className="bg-[#fdfdfe] dark:bg-zinc-700 p-4 rounded-lg my-4 grow">
                  <p className="text-lg font-bold">Apr 28, 10:30 AM</p>
                  <p className="text-zinc-600 dark:text-zinc-300 text-lg font-medium">
                    Dr. Smith
                  </p>
                  <hr className="border-[#E9EDF2]" />
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">
                    General Checkup
                  </p>
                  <div className="flex items-center gap-4 mt-0">
                    <img src="/cat.png" alt="Cat" className="w-12 h-12 " />
                    <p className="text-lg font-bold">Fluffy, 3 years</p>
                  </div>
                </div>
                <div className="px-8">
                  <button
                    type="button"
                    className="text-white transition-colors duration-300 font-extrabold text-center flex w-full rounded-md cursor-pointer bg-[#4C9FCA] hover:bg-[#438cb1] dark:bg-[#7b9baab2] dark:hover:bg-[#617c88b2] focus:ring-4 focus:ring-[#2557D6]/50 box-border border border-transparent focus:outline-none leading-5 rounded-base text-sm px-4 py-2.5 justify-center items-center dark:focus:ring-[#2557D6]/50"
                  >
                    View Details
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M9 6l6 6l-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full overflow-hidden rounded-[2rem] relative">
              {/* Light mode image */}
              <Image
                src="/pet-preview-2.jpg"
                alt="pet preview light"
                width={1000}
                draggable={false}
                height={600}
                className="block dark:hidden rounded-[2rem] w-full h-full object-cover dark:object-left"
                priority
              />

              {/* Dark mode image */}
              <Image
                src="/pet-preview-3.jpg"
                alt="pet preview dark"
                width={1000}
                draggable={false}
                height={600}
                className="hidden dark:block rounded-[2rem] w-full h-full object-cover dark:object-left"
                priority
              />

              <div className="absolute bottom-0 left-0 w-full bg-[#d6ae68bd] dark:bg-blue-900/40 h-25 ps-10">
                <h2 className="text-2xl text-white mt-2">Animal Safety Tips</h2>
                <hr className="my-1"/>
                <a href="#" className="text-white decoration-0 ps-5">Read Article</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 @md:grid-cols-5 gap-4 w-full text-center">
            <div className="w-full flex flex-col bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/calendar.png"
                alt="vetrenarian"
                width={60}
                height={60}
                priority
              />
              <div>
                <p>Book Appointment</p>
              </div>
            </div>
            <div className="w-full flex flex-col bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/pet-care.png"
                alt="vetrenarian"
                width={60}
                height={60}
                priority
              />
              <div>
                <p>My pets</p>
              </div>
            </div>
            <div className="w-full flex flex-col bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/doctor-notes.png"
                alt="vetrenarian"
                width={60}
                height={60}
                priority
              />
              <div>
                <p>Medical Records</p>
              </div>
            </div>
            <div className="w-full flex flex-col bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/notification-blue.png"
                alt="vetrenarian"
                width={60}
                height={60}
                priority
              />
              <div>
                <p>Reminders</p>
              </div>
            </div>
            <div className="w-full flex flex-col col-span-2 sm:col-span-1 bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/account.png"
                alt="vetrenarian"
                width={60}
                height={60}
                priority
              />
              <div>
                <p>Profile</p>
              </div>
            </div>
          </div>


        </div>
      </main>
    </div>
  );
}
