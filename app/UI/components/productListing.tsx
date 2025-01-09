"use client";
import { useState } from "react";
import { Card } from "./card";
import { ContainerWrapper } from "./containerWrapper";
import { IoIosSearch } from "react-icons/io";

// Define interfaces for the tab data and card data
interface CardData {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
}

interface TabData {
  [key: string]: CardData[];
}

const tabData: TabData = {
  featured: [
    {
      id: 1,
      title: "AI Featured 1",
      description: "Automate your tasks with powerful AI models.",
      imageSrc: "/dummy_112.jpeg", // Add relevant image path
    },
    {
      id: 2,
      title: "AI Featured 2",
      description:
        "Streamline your development process with AI-driven workflows.",
      imageSrc: "/dummy_2.png", // Add relevant image path
    },
  ],
  Workflows: [
    {
      id: 1,
      title: "AI Workflow 1",
      description: "Automate your tasks with powerful AI models.",
      imageSrc: "/dummy_112.jpeg", // Add relevant image path
    },
    {
      id: 2,
      title: "AI Workflow 2",
      description:
        "Streamline your development process with AI-driven workflows.",
      imageSrc: "/dummy_2.png", // Add relevant image path
    },
  ],
  Integrations: [
    {
      id: 1,
      title: "Integration 1",
      description: "Connect seamlessly with third-party services.",
      imageSrc: "/dummy_112.jpeg", // Add relevant image path
    },
    {
      id: 2,
      title: "Integration 2",
      description: "Enhance your platform with additional integrations.",
      imageSrc: "/dummy_2.png", // Add relevant image path
    },
  ],
  Tools: [
    {
      id: 1,
      title: "Tool 1",
      description: "Boost your workflow with this useful tool.",
      imageSrc: "/dummy_112.jpeg", // Add relevant image path
    },
    {
      id: 2,
      title: "Tool 2",
      description: "Increase productivity with this amazing tool.",
      imageSrc: "/dummy_2.png", // Add relevant image path
    },
    {
      id: 3,
      title: "Tool 3",
      description: "Increase productivity with this amazing tool.",
      imageSrc: "/dummy_2.png", // Add relevant image path
    },
  ],
};

export const ProductListing = () => {
  const [selectedTab, setSelectedTab] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleTabClick = (tab: string) => {
    setSelectedTab(tab);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = tabData[selectedTab].filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContainerWrapper className="min-h-screen flex flex-col items-center md:my-24">
      <div className="flex flex-col space-y-5 w-full md:w-[55%] mx-auto">
        <h2 className="text-center text-4xl md:text-5xl font-semibold capitalize">
          Unleash the Power of Custom AI Workflows
        </h2>
        <p className="text-center text-xl">
          Discover and create custom AI workflows on the aetherOS Marketplace,
          combining advanced AI models, integrations, and powerful automation
          tools tailored to your needs.
        </p>
        <div className="relative w-full">
          <input
            className="w-full border border-black py-2.5 rounded-md bg-transparent text-black px-12 outline-none placeholder-black"
            placeholder="Search"
            value={searchQuery}
            onChange={handleSearch}
          />
          <IoIosSearch className="text-3xl absolute top-[20%] left-3" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col w-full md:w-[70%] mx-auto">
        <div className="flex space-x-4 mt-8 justify-center md:overflow-x-auto overflow-x-scroll">
          {Object.keys(tabData).map((tab) => (
            <button
              key={tab}
              className={`py-2 px-6 text-lg font-medium ${
                selectedTab === tab
                  ? "text-primary border-b border-primary"
                  : "text-black border-b border-transparent"
              }`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {filteredData.map((card) => (
            <Card
              key={card.id}
              title={card.title}
              description={card.description}
              imageSrc={card.imageSrc}
            />
          ))}
        </div>
      </div>
    </ContainerWrapper>
  );
};
