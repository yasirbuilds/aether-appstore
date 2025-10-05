"use client";
import { useState, useRef, useEffect } from "react";
import { Card } from "./card";
import { ContainerWrapper } from "./containerWrapper";
import { IoIosSearch } from "react-icons/io";
import { productData } from "@/data/productData";
import { ProductDetail } from "./productDetail";
import { IProductProps } from "@/types";

export const ProductListing = () => {
  const [selectedTab, setSelectedTab] = useState<string>("Featured");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<IProductProps | null>(null);
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const handleTabClick = (tab: string) => {
    setSelectedTab(tab);

    // Scroll to center the selected tab
    if (tabContainerRef.current) {
      const selectedTabElement = tabRefs.current[tab];
      if (selectedTabElement) {
        // Calculate center position for the tab
        const containerCenter = tabContainerRef.current.clientWidth / 2;
        const tabCenter = selectedTabElement.offsetLeft + (selectedTabElement.offsetWidth / 2);
        
        // Calculate scroll position to center the tab
        const scrollPosition = tabCenter - containerCenter;
        
        tabContainerRef.current.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = productData[selectedTab].filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContainerWrapper className="min-h-screen flex flex-col items-center md:my-24 px-4">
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
        <div 
          ref={tabContainerRef}
          className="w-full overflow-x-auto no-scrollbar"
        >
          <div className="flex space-x-4 mt-8 justify-center min-w-max">
            {Object.keys(productData).map((tab) => (
              <>
              <button
                ref={(el) => tabRefs.current[tab] = el}
                key={tab}
                className={`whitespace-nowrap py-2 px-6 text-lg font-medium ${
                  selectedTab === tab
                    ? "bg-gradient-to-r from-primary/70 to-secondary rounded-full text-white"
                    : "text-black border-b-2 border-transparent"
                }`}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </button>
              </>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {filteredData.map((card) => (
            <div
              className="w-full h-full"
              key={card.id}
              onClick={() => {
                setIsModalOpen(true);
                setSelectedProduct(card);
              }}
            >
              <Card
                title={card.title}
                shortDescription={card.shortDescription}
                imageSrc={card.imageSrc}
              />
            </div>
          ))}
        </div>
      </div>
      {selectedProduct && (
        <ProductDetail
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          selectedProduct={selectedProduct}
        />
      )}
    </ContainerWrapper>
  );
};