import { MessageCircleHeart } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const Hero = () => {
  const whatsappNumber = "923043681438";
  const message =
    "Hi Abdullah, I saw your portfolio and would like to connect!";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
  const githubLink = "https://github.com/Programmer155"; // replace with your GitHub URL

  return (
    <section
    id="home" 
    className="w-full pb-8 pt-20 px-2 md:px-8 lg:px-32 xl:px-42 flex items-center justify-center flex-col md:flex-row md:gap-12 lg:gap-16">
      <img
        src="pic.jpeg"
        alt="my profile pic"
        className="w-42 h-42 lg:w-96 lg:h-96 rounded-full object-contain border-4 border-zinc-200"
      />

      <div className="w-full flex items-center md:items-start justify-center flex-col gap-4 lg:gap-8 mt-6 md:mt-0">
        <h1 className="text-2xl lg:text-5xl font-medium">Abdullah Sohail</h1>
        <p className="text-center md:text-start text-zinc-400 md:text-2xl">
          I build clean, responsive, and user-friendly web interfaces using
          modern technologies like React and Tailwind CSS.
        </p>

        {/* Buttons container */}
        <div className="flex gap-4 mt-4">
          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 font-medium py-3 lg:py-4 px-5 lg:px-6 lg:text-lg rounded-xl hover:bg-zinc-300 transition-colors cursor-pointer"
          >
            <MessageCircleHeart className="font-medium w-5 lg:w-6 h-auto" />
            Connect with me
          </a>

          {/* GitHub Button */}
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gray-800 text-white font-medium py-3 lg:py-4 px-5 lg:px-6 lg:text-lg rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <FaGithub size={24} />
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;