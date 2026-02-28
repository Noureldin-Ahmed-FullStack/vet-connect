import Image from "next/image";
import { getPet, PetData } from "./pet";

export default async function PetItem() {
  const pets = await getPet();
  if (!pets || pets.length === 0) {
    return (
      <div className="w-full flex flex-col @lg:flex-row col-span-1 @lg:col-span-2 bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md">
        <p className="font-bold text-lg">No pets found</p>
      </div>
    );
  }
  const petCards = pets.map((pet: PetData) => {
    return (
      <div
        key={pet.id}
        className="w-full flex flex-col @lg:flex-row col-span-1 @lg:col-span-2 bg-blue-200/50 dark:bg-zinc-800 hover:bg-blue-300/60 dark:hover:bg-zinc-700 transition-colors duration-300 cursor-pointer text-sky-950 text-md dark:text-neutral-50 rounded-lg p-4 items-center gap-2 shadow-md"
      >
        <Image
          src={pet.type === "cat" ? "/cat.png" : "/dog.png"}
          alt={pet.name}
          width={80}
          height={80}
          priority
        />
        <div className="text-left ms-4">
          <p className="font-extrabold text-2xl">{pet.name}</p>
          <p className="font-extralight">{pet.age} Years old</p>
          <p className="font-extralight">
            {pet.breed} - {pet.type}
          </p>
        </div>
      </div>
    );
  });
    return <>{petCards}</>;
}
