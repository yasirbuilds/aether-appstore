import { IProductProps } from "@/types";
import Image from "next/image";

export const Card = ({ title, shortDescription, imageSrc }: IProductProps) => {
  return (
    <div className="bg-white/40 backdrop-blur-2xl p-6 rounded-md shadow-lg cursor-pointer hover:scale-[1.02] transition duration-200 h-full">
      <div className="flex items-start justify-between space-x-3">
        <Image
          src={imageSrc}
          alt={title}
          width={200}
          height={200}
          className="w-16 h-16 object-cover rounded-full"
        />
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="mt-2">{shortDescription}</p>
          <button className="bg-primary/80 rounded-md px-2 py-1 text-white mt-4">
            Get Now
          </button>
        </div>
      </div>
    </div>
  );
};
