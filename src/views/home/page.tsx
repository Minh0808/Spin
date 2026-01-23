/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import Rotation from '@/components/rotation';
import images from '@/configs/images';
import { useGetProfileQuery } from '@/redux/services/api/auth';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import Nav from '../nav';

const HomePage = () => {
  const token =
  typeof window !== 'undefined'
    ? localStorage.getItem('token')
    : null;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const Profile = useGetProfileQuery(undefined, {
    skip: !isMounted || !token,
  });

  const idUser = Profile.data?.id || '';

  return (
    <div>
      <Nav idUser={idUser} />

      <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover md:scale-110"
        >
          <source src={images.bgVideo} />
        </video>

        <Rotation
          Profile={Profile}
          idUser={idUser}
        />
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
      />
    </div>
  );
};

export default HomePage;
