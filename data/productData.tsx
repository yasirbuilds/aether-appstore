import { IProductProps } from "@/types";

export interface TabData {
  [key: string]: IProductProps[];
}

export const productData: TabData = {
  Featured: [
    {
      id: 1,
      title: "AI Featured 1",
      shortDescription: "Automate your tasks with powerful AI models.",
      description:
        "Experience the power of AI-driven automation to streamline your workflow. Our powerful AI models can handle repetitive tasks, allowing you to focus on what truly matters.",
      imageSrc: "/dummy_112.jpeg",
      code: `
   const automateTasks = () => {
   console.log("Automating tasks AI.");
    };
    
   automateTasks();
          `,
    },
    {
      id: 2,
      title: "AI Featured 2",
      shortDescription:
        "Streamline your development process with AI-driven workflows.",
      description:
        "Transform your development process with AI workflows designed to optimize efficiency and reduce errors. Integrate seamlessly with existing tools and create a development pipeline that works smarter.",
      imageSrc: "/dummy_2.png",
      code: `
const streamlineWorkflow = () => {
console.log("Streamlining development process with AI-driven workflows.");
};
    
streamlineWorkflow();
          `,
    },
  ],
  Workflows: [
    {
      id: 1,
      title: "AI Workflow 1",
      shortDescription: "Optimize workflows with intelligent task management.",
      description:
        "Leverage AI to intelligently manage tasks and enhance productivity. Streamline your operations with smarter workflow automation.",
      imageSrc: "/dummy_112.jpeg",
      code: `
const manageTasks = () => {
console.log("Managing tasks with AI workflows.");
};

manageTasks();
          `,
    },
    {
      id: 2,
      title: "AI Workflow 2",
      shortDescription: "Collaborate efficiently with AI-enhanced tools.",
      description:
        "Improve team collaboration by integrating AI-powered tools designed for efficient task delegation and progress tracking.",
      imageSrc: "/dummy_2.png",
      code: `
const enhanceCollaboration = () => {
console.log("Enhancing team collaboration with AI workflows.");
};

enhanceCollaboration();
          `,
    },
  ],
  Integrations: [
    {
      id: 1,
      title: "Integration 1",
      shortDescription: "Seamlessly connect with third-party platforms.",
      description:
        "Integrate effortlessly with popular third-party platforms to expand your system's capabilities and simplify operations.",
      imageSrc: "/dummy_112.jpeg",
      code: `
const connectThirdParty = () => {
console.log("Connecting with third-party platforms.");
};

connectThirdParty();
          `,
    },
    {
      id: 2,
      title: "Integration 2",
      shortDescription: "Enhance connectivity with robust APIs.",
      description:
        "Boost platform functionality with seamless API integrations, allowing for greater flexibility and scalability.",
      imageSrc: "/dummy_2.png",
      code: `
const enhanceAPI = () => {
console.log("Enhancing connectivity with robust APIs.");
};

enhanceAPI();
          `,
    },
  ],
  Tools: [
    {
      id: 1,
      title: "Tool 1",
      shortDescription: "Supercharge your productivity with AI-driven tools.",
      description:
        "Discover tools powered by AI to help you achieve more in less time. Tailored for professionals aiming to maximize efficiency.",
      imageSrc: "/dummy_112.jpeg",
      code: `
const boostProductivity = () => {
console.log("Boosting productivity with AI tools.");
};

boostProductivity();
          `,
    },
    {
      id: 2,
      title: "Tool 2",
      shortDescription: "Accelerate tasks with intelligent automation tools.",
      description:
        "Simplify complex tasks and reduce errors with our state-of-the-art automation tools designed for professionals.",
      imageSrc: "/dummy_2.png",
      code: `
const automateProcesses = () => {
console.log("Automating processes with intelligent tools.");
};

automateProcesses();
          `,
    },
    {
      id: 3,
      title: "Tool 3",
      shortDescription: "Enhance workflows with innovative solutions.",
      description:
        "Revolutionize the way you work with innovative AI tools designed to solve complex problems and enhance overall efficiency.",
      imageSrc: "/dummy_2.png",
      code: `
const enhanceWorkflow = () => {
console.log("Enhancing workflows with innovative AI tools.");
};

enhanceWorkflow();
          `,
    },
  ],
};
