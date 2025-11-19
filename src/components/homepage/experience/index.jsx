// @flow strict

// import { experiences } from "@/utils/data/experience";
// import Image from "next/image";
// import { BsPersonWorkspace } from "react-icons/bs";
// import AnimationLottie from "../../helper/animation-lottie";
// import GlowCard from "../../helper/glow-card";
// import experience from '/public/lottie/code.json';
import React from 'react';
import Image from 'next/image'; // Assuming you're using Next.js
import { BsPersonWorkspace } from 'react-icons/bs'; // Assuming you're using react-icons
import GlowCard from './'; // Assuming you have this component
import AnimationLottie from './AnimationLottie'; // Assuming this is the Lottie animation component
import experience from './path/to/your/lottie/file.json'; // Add your animation path

// Dummy experiences data. Replace with actual data or fetched data
const experiences = [
  {
    id: 1,
    duration: 'Jan 2022 - Present',
    title: 'Software Engineer',
    company: 'Tech Company',
  },
  {
    id: 2,
    duration: 'May 2020 - Dec 2021',
    title: 'Frontend Developer',
    company: 'Design Studio',
  },
  // Add more experience objects
];

function Experience() {
  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Section Background"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Experiences
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Lottie Animation */}
          <div className="flex justify-center items-start">
            <div className="w-full h-full">
              <AnimationLottie animationPath={experience} />
            </div>
          </div>

          {/* Experiences list */}
          <div>
            <div className="flex flex-col gap-6">
              {experiences.length > 0 ? (
                experiences.map((experience) => (
                  <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
                    <div className="p-3 relative">
                      <Image
                        src="/blur-23.svg"
                        alt="Background Decoration"
                        width={1080}
                        height={200}
                        className="absolute bottom-0 opacity-80"
                      />
                      <div className="flex justify-center">
                        <p className="text-xs sm:text-sm text-[#16f2b3]">
                          {experience.duration}
                        </p>
                      </div>
                      <div className="flex items-center gap-x-8 px-3 py-5">
                        <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                          <BsPersonWorkspace size={36} />
                        </div>
                        <div>
                          <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                            {experience.title}
                          </p>
                          <p className="text-sm sm:text-base">
                            {experience.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                ))
              ) : (
                <p className="text-center text-white">No experiences available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
