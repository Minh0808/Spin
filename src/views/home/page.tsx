"use client";
import Rotation from "@/components/rotation";
import images from "@/configs/images";

import Nav from "../nav";

const HomePage = () => {
  

  return (
    <div>
      <Nav />
      <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110">
          <source src={images.bgVideo} />
        </video>
        <Rotation />
      </div>
    </div>
  );
};

export default HomePage;
