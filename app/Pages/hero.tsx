import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Hero() {

  const arr = [1,2,4,5]

  return (
    <section id="home" className="relative h-screen flex flex-col justify-end px-40">
      
      {/* Background Image */}
      <Image 
        src={'/images/hero_1.jpg'} 
        className="absolute left-0 top-0 h-full w-full object-cover z-0"
        alt="hero-img"
        fill
        />

        {/* Overlay */}
        <div className="absolute left-0 bottom w-full h-[40%] bg-linear-to-t from-neutral-950 to-transparent z-10"/>


        {/* Hero Text */}
        <div className="flex justify-between items-center z-10 w-full mb-5 py-10 border-b border-white">

          <div className="flex flex-col">
            <h1 className="text-8xl text-white">Stuctura</h1>
            <h2 className="text-5xl text-neutral-200">Consulting Engineers</h2>
          </div>

          <div className="max-w-[25%] flex-col">
            <p className="mb-5 text-neutral-200">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Integer ac eros eu justo eleifend gravida non at lectus. Donec tempus justo vitae lacus dapibus, et tincidunt eros sagittis.</p>
            <div className="flex gap-5">
              <button className="text-neutral-800 border border-white bg-white rounded-full w-[190px] py-2">Start Your Project</button>
              <button className="text-white border border-white rounded-full w-[190px] py-2">View our Work</button>
            </div>
          </div>
          
        </div>


        {/* Bottom Navigation */}
        <div className="flex flex-col w-full z-10 mb-10">
          <div className="flex justify-between mb-5">
            <ChevronLeft size={35} className="opacity-50 hover:opacity-100 cursor-pointer transition-all"/>
            <ChevronRight size={35} className="opacity-50 hover:opacity-100 cursor-pointer transition-all"/>
          </div>

          <div className="self-end flex gap-2">
            {arr.map((_,i) => (
              <div key={i} className="h-2 w-25 rounded-lg bg-white"/>
            ))}
          </div>
        </div>
    </section>
  );
}
