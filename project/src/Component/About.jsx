

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import gsap from "gsap";
import about from "./photos/aboutus.jpeg";

const AnimatedImage = () => {
  const meshRef = useRef();
  const texture = useLoader(TextureLoader, about);

  useEffect(() => {
    gsap.to(meshRef.current.position, {
      y: "+=0.4",
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      duration: 3,
    });
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(clock.elapsedTime) * 0.5;
      meshRef.current.rotation.x = Math.cos(clock.elapsedTime) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <planeGeometry args={[6, 4]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
};

const AboutUs = () => {
  return (
    <div className="relative flex items-center justify-center min-h-screen py-12 bg-gradient-to-br from-[#F1FAEE] to-[#A8DADC] mt-20">
      <div className="flex flex-col md:flex-row items-center max-w-6xl w-full mx-6 md:mx-auto bg-white/40 backdrop-blur-lg p-10 rounded-2xl shadow-lg">
        
        {/* Left-Aligned Text Content */}
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-5xl font-bold text-gray-900 drop-shadow-md">About Us</h2>
          <p className="text-lg text-gray-700 mt-4">
          At Spand Rehab, we believe the key to a healthy, pain-free life is movement. Our expert physiotherapists combine proven techniques with modern, evidence-based practices to help you recover, get stronger, and thrive.

          </p>
          <p className="text-lg text-gray-800 mt-4 leading-relaxed">
          Our dedicated specialists are passionate about guiding you toward recovery by not only relieving pain but also increasing long-term wellness and flexibility. Each session is tailored to your unique needs, ensuring a holistic approach that restores movement, strength, and confidence.
          <br/> <br/>Whether you are an athlete striving for top performance, a family member looking for care for a loved one, or an individual on the road to recovery, our treatment plans are designed to meet individual needs and support your journey to a healthier, more active life.
          </p>
          <button className="mt-6 px-8 py-3 text-lg font-semibold bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition">
            Get in Touch
          </button>
        </div>

        {/* 3D Animated Image */}
        <div className="w-full md:w-1/2 h-[400px] flex items-center justify-center mt-8 md:mt-0">
          <Canvas
            style={{ width: "100%", height: "100%" }}
            camera={{ position: [0, 0, 7], fov: 50 }}
            shadows
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[2, 5, 5]} intensity={1.2} castShadow />
            <AnimatedImage />
          </Canvas>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;