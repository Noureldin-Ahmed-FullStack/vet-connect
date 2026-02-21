import { faPaw } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconCirclePlus } from "@tabler/icons-react";
import Image from "next/image";
import LogOutButton from "./LogOutButton";
import DeleteAccountButton from "./DeleteAccountButton";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-900">
      <main className="flex min-h-screen w-full flex-col items-center justify-center py-5 px-5 sm:px-16 bg-white dark:bg-zinc-900 @container sm:items-start transition-colors duration-300">
        <h1 className="text-[#386D91] dark:text-zinc-300 text-[2rem] font-extrabold mb-5">
          Welcome, Ali Kassab!{" "}
          <FontAwesomeIcon icon={faPaw} className="rotate-12" size={"lg"} />
        </h1>
        <div className="flex flex-col w-full items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-4 w-full">
            <div className="w-full flex flex-col bg-[#DCEFFA] dark:bg-zinc-800 text-sky-950 dark:text-sky-50 font-bold text-md rounded-[2rem]">
              <div className="p-4 grow flex flex-col">
                <p className="dark:text-sky-50">Your Data</p>
                <div className="bg-[#fdfdfe] dark:bg-zinc-700 p-4 rounded-lg my-4 grow">
                  <div className="flex items-center justify-between w-full my-1">
                    <p className="text-lg font-bold">Username</p>

                    <button
                      type="button"
                      className="text-white transition-colors duration-300 font-extrabold text-center flex rounded-md cursor-pointer bg-[#4C9FCA] hover:bg-[#438cb1] dark:bg-[#7b9baab2] dark:hover:bg-[#617c88b2] focus:ring-4 focus:ring-[#2557D6]/50 box-border border border-transparent focus:outline-none leading-5 rounded-base text-sm px-2 py-1 justify-center items-center dark:focus:ring-[#2557D6]/50"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="flex items-center justify-between w-full my-1">
                    <p className=" text-zinc-600 dark:text-zinc-300 text-lg font-medium">
                      user@gmail.com
                    </p>
                    <button
                      type="button"
                      className="text-white transition-colors duration-300 font-extrabold text-center flex rounded-md cursor-pointer bg-[#4C9FCA] hover:bg-[#438cb1] dark:bg-[#7b9baab2] dark:hover:bg-[#617c88b2] focus:ring-4 focus:ring-[#2557D6]/50 box-border border border-transparent focus:outline-none leading-5 rounded-base text-sm px-2 py-1 justify-center items-center dark:focus:ring-[#2557D6]/50"
                    >
                      Edit
                    </button>
                  </div>
                  <hr className="border-[#E9EDF2]" />
                  <div className="flex items-center justify-between w-full my-1">
                    <p className=" text-zinc-600 dark:text-zinc-300 text-sm">
                      password: ********
                    </p>
                    <button
                      type="button"
                      className="text-white transition-colors duration-300 font-extrabold text-center flex rounded-md cursor-pointer bg-[#4C9FCA] hover:bg-[#438cb1] dark:bg-[#7b9baab2] dark:hover:bg-[#617c88b2] focus:ring-4 focus:ring-[#2557D6]/50 box-border border border-transparent focus:outline-none leading-5 rounded-base text-sm px-2 py-1 justify-center items-center dark:focus:ring-[#2557D6]/50"
                    >
                      Change
                    </button>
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
            <div className=" w-full h-full p-6 bg-white border border-gray-400 rounded-2xl shadow-md dark:bg-slate-800 dark:border-slate-700">
              <div className="flex flex-col items-center space-y-4">
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                  Account Actions
                </h3>

                <LogOutButton />

                <DeleteAccountButton />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 @lg:grid-cols-5 gap-4 w-full text-center">
            <div className="w-full flex flex-col @lg:flex-row col-span-1 @lg:col-span-2 bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/cat.png"
                alt="vetrenarian"
                width={80}
                height={80}
                priority
              />
              <div className="text-left ms-4">
                <p className=" font-extrabold text-2xl">Carl Bob Jr.</p>
                <p className="font-extralight">6 Years old</p>
                <p className="font-extralight">Sherazy - Cat</p>
              </div>
            </div>
            <div className="w-full flex flex-col @lg:flex-row col-span-1 @lg:col-span-2 bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <Image
                className=""
                src="/dog.png"
                alt="vetrenarian"
                width={80}
                height={80}
                priority
              />
              <div className="text-left ms-4">
                <p className=" font-extrabold text-2xl">Rex Abu 7amada</p>
                <p className="font-extralight">4 Years old</p>
                <p className="font-extralight">German Shepard - Dog</p>
              </div>
            </div>
            <div className="w-full col-span-2 @md:col-span-1 flex flex-col bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 font-bold text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
              <IconCirclePlus size={90} />
              <div>
                <p>Add new pet</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
