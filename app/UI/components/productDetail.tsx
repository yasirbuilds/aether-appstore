import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Modal, ModalBody, ModalContent } from "./global/animated-modal";
import { IProductProps } from "@/types";
import { IoCopy } from "react-icons/io5";

interface ProductDetailProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  selectedProduct: IProductProps;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  isModalOpen,
  setIsModalOpen,
  selectedProduct,
}) => {
  const [activeTab, setActiveTab] = useState<string>("readMe");
  const [scriptCopied, setScriptCopied] = useState(false);

  const copyToClipboard = (text: string | any) => {
    navigator.clipboard.writeText(text);
    setScriptCopied(true);
  };

  useEffect(() => {
    if (!isModalOpen) {
      setScriptCopied(false);
      setActiveTab("readMe");
    }
  }, [isModalOpen]);

  return (
    <section>
      {isModalOpen && (
        <Modal open={isModalOpen} setOpen={setIsModalOpen}>
          <ModalBody>
            <ModalContent className="flex flex-col items-center justify-center space-y-4">
              {/* Tabs Navigation */}
              <Image
                src={selectedProduct.imageSrc}
                alt={selectedProduct.title}
                height={200}
                width={200}
                className="w-[80px] h-[80px] rounded-full"
              />
              <h2 className="text-2xl font-semibold">
                {selectedProduct.title}
              </h2>
              <p className="text-center">{selectedProduct.shortDescription}</p>
              <div className="w-full flex justify-around border-b border-gray-300">
                <button
                  className={`py-2 px-4 font-semibold ${
                    activeTab === "readMe"
                      ? "text-primary border-b-2 border-primary"
                      : "text-gray-500"
                  }`}
                  onClick={() => setActiveTab("readMe")}
                >
                  Read Me
                </button>
                <button
                  className={`py-2 px-4 font-semibold ${
                    activeTab === "script"
                      ? "text-primary border-b-2 border-primary"
                      : "text-gray-500"
                  }`}
                  onClick={() => setActiveTab("script")}
                >
                  Script
                </button>
              </div>

              {/* Tabs Content */}
              {activeTab === "readMe" && (
                <div className="flex flex-col items-center space-y-4">
                  <p className="text-lg text-center mt-4">
                    {selectedProduct.description}
                  </p>
                </div>
              )}

              {activeTab === "script" && (
                <div className="w-full p-4 bg-gray-100 rounded-md">
                  <div
                    className={`flex items-center justify-end cursor-pointer w-fit  ${
                      scriptCopied ? "text-primary" : "text-gray-500"
                    }`}
                    onClick={() => {
                      copyToClipboard(selectedProduct.code);
                    }}
                  >
                    <IoCopy />
                    <span className={`ml-2`}>
                      {scriptCopied ? "Copied!" : "Copy"}
                    </span>
                  </div>
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                    {selectedProduct.code}
                  </pre>
                </div>
              )}
            </ModalContent>
          </ModalBody>
        </Modal>
      )}
    </section>
  );
};
