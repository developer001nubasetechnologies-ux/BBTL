import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, ShieldCheck, HeartHandshake, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen pb-20">
      <section className="bg-[#0E0D12] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-script text-[#F5B81C] text-2xl">Crafted Fresh Daily</p>
          <h1 className="mt-1 text-3xl sm:text-5xl font-black uppercase tracking-tight">
            THE PIZZA MAKER <span className="text-[#ED1233]">SINCE 2013</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            Born from a passion for generous gourmet toppings, house-made dough, and genuine local hospitality — proudly serving Petersham (NSW) and Werribee (VIC).
          </p>
        </div>
      </section>

      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-14 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/story-kitchen.jpg"
              alt="The Pizza Maker Team"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4162A]">
              OUR STORY
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#171C21]">
              Hand-Crafted Gourmet Pizza Since Day One
            </h2>
            <p className="text-sm leading-relaxed text-[#5A626D]">
              Since opening our doors in 2013, The Pizza Maker has stayed true to a simple promise: prepare dough fresh every morning, simmer our signature sauces in-house, and never hold back on toppings.
            </p>
            <p className="text-sm leading-relaxed text-[#5A626D]">
              Whether you are ordering our signature Garlic Prawn &amp; Feta pizza, a comforting bowl of creamy pasta, or a Coeliac-safe gluten-free base prepared with strict kitchen care, every meal is baked fresh to order.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="px-6 py-3 rounded-xl bg-[#ED1233] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Explore Our Menu
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-6 py-3 rounded-xl border-2 border-[#171C21] text-[#171C21] hover:bg-gray-50 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Visit Our Stores
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Flame,
              title: 'Daily Fresh Dough',
              text: 'Cold-fermented for a light, crisp crust and soft airy bite.',
            },
            {
              icon: ShieldCheck,
              title: 'Coeliac-Safe GF Care',
              text: 'Dedicated gluten-free bases and careful preparation trusted by locals.',
            },
            {
              icon: Award,
              title: 'Generous Toppings',
              text: 'Edge-to-edge Australian cheeses, marinated meats & fresh produce.',
            },
            {
              icon: HeartHandshake,
              title: '2 Local Communities',
              text: 'Proudly baking nightly for families in Petersham NSW & Werribee VIC.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#ECE5DA]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FCECEF] text-[#D4162A] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#171C21]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#646D78]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
