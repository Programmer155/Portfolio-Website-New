import { SquareTerminal , Palette , Gauge , TabletSmartphone , ArrowRight } from 'lucide-react';



const services = () => {
  return (
    <section 
    id="services" 
    className="w-full px-2 md:px-8 lg:px-32 xl:px-42 py-4 md:py-8 ">
      <div className="flex items-center justify-center"><h1 className="  text-blue-300 bg-blue-800 flex items-center justify-center border-0 border-white-500 w-25 h-8 rounded-4xl">SERVICES</h1></div>
      <div className="text-4xl pt-8 font-bold flex items-center justify-center">WHAT I DO</div> 


      <div className="  bg-gray-700 border-none mt-10 border-white rounded-2xl px-2 h-70 md:h-60 lg:h-60 xl:h-60">
        <div>
        <div className="text-blue-800 pt-6 flex items-center justify-center"><SquareTerminal size={60} /></div>
        <div className="text-3xl pt-2 flex items-center justify-center">Single Page Application</div>
        <div className="text-xl pt-4 pl-5 wrap-break-word flex items-center justify-center"><p>Building next-generation web applications with React and Next.js that are fast, fluid, and feature-rich.Where clean code meets powerful functionality and beautiful design.</p></div>
        </div>
      </div>

      <div className="  bg-gray-700 border-none mt-7 border-white rounded-2xl px-2 h-70 md:h-60 lg:h-60 xl:h-60">
        <div>
        <div className="text-blue-800 pt-6 flex items-center justify-center"><Palette size={60} /></div>
        <div className="text-3xl pt-2 flex items-center justify-center">UI Implementation</div>
        <div className="text-xl pt-4 pl-5 flex items-center justify-center">Turning Figma concepts into beautifully respon- sive, pixel-perfect Tailwind CSS experiences. Obsessed with precision, performance, and visual excellence across all devices.</div>
        </div>
      </div>

      <div className="  bg-gray-700 border-none mt-7 border-white rounded-2xl px-2 h-70 md:h-60 lg:h-60 xl:h-60">
        <div>
        <div className="text-blue-800 pt-6 flex items-center justify-center"><Gauge size={60} /></div>
        <div className="text-3xl pt-2 flex items-center justify-center">Performance Optimization</div>
        <div className="text-xl pt-4 pl-5 flex items-center justify-center">Optimizing performance, SEO, and accessibility to create lightning-fast, high-ranking websites.Relentlessly improving Core Web Vitals for smoother, faster.</div>
        </div>
      </div>

      <div className="  bg-gray-700 border-none mt-7 border-white rounded-2xl px-2 h-70 md:h-60 lg:h-60 xl:h-60">
        <div>
        <div className="text-blue-800 pt-6 flex items-center justify-center"><TabletSmartphone size={60} /></div>
        <div className="text-3xl pt-2 flex items-center justify-center">Mobile-First Design</div>
        <div className="text-xl pt-4 pl-5 flex items-center justify-center">Crafting adaptive, fluid layouts that look stunning on desktops, tablets, and mobile screens.Built for flexibility, performance, and pixel-perfect precision across every breakpoint.</div>
        </div>
      </div>


      <div className=" mt-5 xl:mt-10 md:flex items-center justify-center ">
          <button className="flex items-center justify-center text-xl gap-2 cursor-pointer border-none border-white rounded-4xl w-118 h-12 bg-blue-600 ">Let's Work Together <div> <ArrowRight size={30}/></div></button>
      </div>
    </section>
  );
}

export default services;
