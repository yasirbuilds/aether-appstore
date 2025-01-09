import { ContainerWrapper } from "./containerWrapper";

export const HeroSection = () => {
  return (
    <section className="flex items-center justify-center md:min-h-[900px]">
      <div className="bg-[url('/Marketplace-banner.png')] bg-no-repeat bg-bottom bg-contain min-h-[900px] absolute top-0 left-0 right-0 -z-10 md:block hidden" />
      <div className="flex flex-col items-center justify-center pt-12 md:pt-0">
        <ContainerWrapper>
          <div className="w-full md:w-[50%]">
            <h1 className="text-5xl md:text-6xl font-bold">
              Unlock the Power of AI Automation
            </h1>
            <p className="text-xl pt-6">
              Welcome to the aetherOS Marketplace, your hub for AI workflows,
              integrations, and tools. Powered by the Aether Framework, we
              empower developers to simplify automation, boost productivity, and
              drive innovation.
            </p>
            <div className="mt-12">
              <button className="bg-primary/80 rounded-mx px-4 py-2 text-white rounded-md text-xl">
                Explore More
              </button>
            </div>
          </div>
        </ContainerWrapper>
      </div>
    </section>
  );
};
