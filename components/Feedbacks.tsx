
import React from 'react';
import { Feedback } from '../types';

const reviews: Feedback[] = [
  {
    id: 1,
    name: "Fulano de Tal",
    comment: "Ambiente fantástico para treinar. As mesas são de primeira linha e os instrutores realmente sabem o que fazem.",
    rating: 5,
    date: "01/11/2024"
  },
  {
    id: 2,
    name: "Ciclano Silva",
    comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    rating: 4,
    date: "25/10/2024"
  },
  {
    id: 3,
    name: "Beltrano Souza",
    comment: "Melhor lugar da região para quem quer levar o tênis de mesa a sério. Recomendo fortemente!",
    rating: 5,
    date: "15/10/2024"
  }
];

const Feedbacks: React.FC = () => {
  return (
    <div className="w-full h-full max-w-7xl mx-auto px-4 flex flex-col pb-12">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-2 w-full">
            <i className="fa-solid fa-star text-lime-400 text-2xl"></i>
            <div className="flex items-center flex-grow">
              <div className="h-1.5 w-24 md:w-64 bg-lime-400 rounded-full"></div>
              <div className="h-[2px] flex-grow bg-[#D9D9D9]"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic uppercase">
            FEED<span className="text-lime-400">BACKS</span>
          </h2>
        </div>
      </div>

      {/* Content Div - Vertically centered */}
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="grid md:grid-cols-3 gap-6 w-full">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-zinc-900 p-8 border border-white/5 relative hover:border-lime-400/40 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-lime-400/20 border border-lime-400 flex items-center justify-center font-bold text-lime-400">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{rev.name}</h4>
                  <div className="flex text-lime-400 text-xs gap-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fa-solid fa-star ${i >= rev.rating ? 'opacity-30' : ''}`}></i>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-400 italic mb-6 leading-relaxed">"{rev.comment}"</p>
              <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{rev.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedbacks;
