import Image from "next/image";

interface CardProps {
  title: string;
  description: string;
  imageSrc: string;
}

export const Card = ({ title, description, imageSrc }: CardProps) => {
  return (
    <div className="bg-white/40 backdrop-blur-2xl p-6 rounded-md shadow-lg cursor-pointer hover:scale-[1.02] transition duration-200 -z-10">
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
          <p className="mt-2">{description}</p>
          <button className="bg-primary/80 rounded-md px-2 py-1 text-white mt-4">Get Now</button>
        </div>
      </div>
    </div>
  );
};
