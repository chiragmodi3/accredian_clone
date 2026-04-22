"use client";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Partners from '@/components/Partners';
import Edge from '@/components/Edge';
import Domain from '@/components/Domain';
import Courses from '@/components/Courses';
import CAT from '@/components/CAT';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Modal from '@/components/Modal';

export default function Home() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <Navbar />

      <Hero setIsModalOpen={setIsModalOpen} />
      <Stats />
      <Partners />
      <Edge />
      <Domain />
      <Courses />
      <CAT />
      <HowItWorks />
      <FAQ setIsModalOpen={setIsModalOpen} />
      <Testimonials />
      <CTA setIsModalOpen={setIsModalOpen} />
      <Footer setIsModalOpen={setIsModalOpen} />

      {isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}