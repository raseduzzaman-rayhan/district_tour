// // import React from 'react';
// // import { Outlet } from 'react-router';

// // const HomePage = () => {
// //     return (
// //         <div>
// //             <Outlet></Outlet>
// //         </div>
// //     );
// // };

// // export default HomePage;


// import React, { useState } from 'react';
// import { Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

// const HomePage = () => {
//     // const destinations = [
//     //     {
//     //         name: "Cox’s Bazar",
//     //         description:
//     //             "Cox’s Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach.",
//     //         image:
//     //             "https://i.ibb.co.com/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//     //     },
//     //     {
//     //         name: "Sreemangal",
//     //         image:
//     //             "https://i.ibb.co.com/XfKWrY9g/sreemangal.jpg",
//     //     },
//     //     {
//     //         name: "Sundarbans",
//     //         image:
//     //             "https://i.ibb.co.com/qYRyzHXL/pexels-rafid-18974570.jpg",
//     //     }
//     // ];


//     const destinations = [
//   {
//     name: "Cox’s Bazar",
//     description:
//       "Cox’s Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach.",
//     image: "https://i.ibb.co/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//   },
//   {
//     name: "Sreemangal",
//     image: "https://i.ibb.co/XfKWrY9g/sreemangal.jpg",
//   },
//   {
//     name: "Sundarbans",
//     image: "https://i.ibb.co/qYRyzHXL/pexels-rafid-18974570.jpg",
//   },
// ];



//     const [active, setActive] = useState(0);

//     return (
//         <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
//             {/* Background Image */}
//             <div
//                 className="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-500"
//                 style={{
//                     backgroundImage: `url(${destinations[active].image})`,
//                 }}
//             ></div>

//             {/* Header */}
//             <header className="relative flex justify-between items-center px-12 py-6">
//                 <div className="text-2xl font-bold flex items-center space-x-2">
//                     <span role="img" aria-label="logo">🧳</span>
//                     <span>Travel Guru</span>
//                 </div>

//                 <div className="flex items-center space-x-8">
//                     <div className="relative">
//                         <input
//                             type="text"
//                             placeholder="Search your Destination..."
//                             className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
//                         />
//                         <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
//                     </div>

//                     <nav className="flex space-x-6">
//                         <a href="#" className="hover:text-yellow-400">News</a>
//                         <a href="#" className="hover:text-yellow-400">Destination</a>
//                         <a href="#" className="hover:text-yellow-400">Blog</a>
//                         <a href="#" className="hover:text-yellow-400">Contact</a>
//                     </nav>

//                     <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
//                         Login
//                     </button>
//                 </div>
//             </header>

//             {/* Main Section */}
//             <main className="relative z-10 px-12 py-16 flex flex-col md:flex-row items-start justify-between">
//                 <div className="max-w-lg space-y-6">
//                     <h1 className="text-6xl font-extrabold">{destinations[active].name}</h1>
//                     <p className="text-gray-200 leading-relaxed">
//                         {destinations[active].description}
//                     </p>
//                     <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400">
//                         Booking <ArrowRight className="ml-2 w-5 h-5" />
//                     </button>
//                 </div>

//                 {/* Destination Cards */}
//                 <div className="flex space-x-6 mt-10 md:mt-0">
//                     {destinations.map((d, i) => (
//                         <div
//                             key={d.name}
//                             className={`relative w-60 h-96 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer ${i === active ? "border-4 border-yellow-400 scale-105" : "opacity-70"
//                                 }`}
//                             onClick={() => setActive(i)}
//                         >
//                             <img
//                                 src={d.image}
//                                 alt={d.name}
//                                 className="w-full h-full object-cover"
//                             />
//                             <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-lg">
//                                 {d.name}
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </main>

//             {/* Slider Controls */}
//             <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6">
//                 <button
//                     onClick={() => setActive((active - 1 + destinations.length) % destinations.length)}
//                     className="bg-white/20 hover:bg-white/40 p-3 rounded-full"
//                 >
//                     <ChevronLeft />
//                 </button>
//                 <button
//                     onClick={() => setActive((active + 1) % destinations.length)}
//                     className="bg-white/20 hover:bg-white/40 p-3 rounded-full"
//                 >
//                     <ChevronRight />
//                 </button>
//             </div>

           
//         </div>
//     );
// };

// export default HomePage;



// import React, { useState } from "react";
// import {
//   Search,
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const HomePage = () => {
//   const destinations = [
//     {
//       name: "Cox’s Bazar",
//       description:
//         "Cox’s Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach.",
//       image: "https://i.ibb.co/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//     },
//     {
//       name: "Sreemangal",
//       description:
//         "Sreemangal is known as the tea capital of Bangladesh, famous for its lush green tea gardens, rainforests, and the famous Seven Layer Tea.",
//       image: "https://i.ibb.co/XfKWrY9g/sreemangal.jpg",
//     },
//     {
//       name: "Sundarbans",
//       description:
//         "The Sundarbans is the world’s largest mangrove forest, home to the Royal Bengal Tiger and a UNESCO World Heritage Site.",
//       image: "https://i.ibb.co/qYRyzHXL/pexels-rafid-18974570.jpg",
//     },
//   ];

//   const [active, setActive] = useState(0);

//   const handlePrev = () => {
//     setActive((prev) => (prev - 1 + destinations.length) % destinations.length);
//   };

//   const handleNext = () => {
//     setActive((prev) => (prev + 1) % destinations.length);
//   };

//   return (
//     <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Background Image with fade transition */}
//       <div className="absolute inset-0">
//         {destinations.map((d, i) => (
//           <div
//             key={i}
//             className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
//               i === active ? "opacity-100" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${d.image})`,
//             }}
//           ></div>
//         ))}
//         <div className="absolute inset-0 bg-black/50"></div>
//       </div>

//       {/* Header */}
//       <header className="relative flex justify-between items-center px-12 py-6 z-10">
//         <div className="text-2xl font-bold flex items-center space-x-2">
//           <span role="img" aria-label="logo">
//             🧳
//           </span>
//           <span>Travel Guru</span>
//         </div>

//         <div className="flex items-center space-x-8">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search your Destination..."
//               className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
//             />
//             <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
//           </div>

//           <nav className="hidden md:flex space-x-6">
//             <a href="#" className="hover:text-yellow-400">
//               News
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Destination
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Blog
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Contact
//             </a>
//           </nav>

//           <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Main Section */}
//       <main className="relative z-10 px-12 py-16 flex flex-col md:flex-row items-start justify-between">
//         <div className="max-w-lg space-y-6">
//           <h1 className="text-6xl font-extrabold drop-shadow-lg">
//             {destinations[active].name}
//           </h1>
//           <p className="text-gray-200 leading-relaxed drop-shadow">
//             {destinations[active].description}
//           </p>
//           <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400 transition">
//             Booking <ArrowRight className="ml-2 w-5 h-5" />
//           </button>
//         </div>

//         {/* Destination Cards */}
//         <div className="flex space-x-6 mt-10 md:mt-0">
//           {destinations.map((d, i) => (
//             <div
//               key={d.name}
//               className={`relative w-60 h-96 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer ${
//                 i === active
//                   ? "border-4 border-yellow-400 scale-105"
//                   : "opacity-70 hover:opacity-90"
//               }`}
//               onClick={() => setActive(i)}
//             >
//               <img
//                 src={d.image}
//                 alt={d.name}
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-lg bg-black/40 py-1">
//                 {d.name}
//               </div>
//             </div>
//           ))}
//         </div>
//       </main>

//       {/* Slider Controls */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
//         <button
//           onClick={handlePrev}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronLeft />
//         </button>
//         <button
//           onClick={handleNext}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronRight />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;


// import React, { useState } from "react";
// import {
//   Search,
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const HomePage = () => {
//   const destinations = [
//     {
//       name: "Cox’s Bazar",
//       description:
//         "Cox’s Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach.",
//       image: "https://i.ibb.co/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//     },
//     {
//       name: "Sreemangal",
//       description:
//         "Sreemangal is known as the tea capital of Bangladesh, famous for its lush green tea gardens, rainforests, and the famous Seven Layer Tea.",
//       image: "https://i.ibb.co/XfKWrY9g/sreemangal.jpg",
//     },
//     {
//       name: "Sundarbans",
//       description:
//         "The Sundarbans is the world’s largest mangrove forest, home to the Royal Bengal Tiger and a UNESCO World Heritage Site.",
//       image: "https://i.ibb.co/qYRyzHXL/pexels-rafid-18974570.jpg",
//     },
//     {
//       name: "Bandarban",
//       description:
//         "Bandarban is known for its breathtaking hills, waterfalls, and tribal culture, making it one of Bangladesh’s top adventure destinations.",
//       image: "https://i.ibb.co/0QJ3pGc/bandarban.jpg",
//     },
//     {
//       name: "Rangamati",
//       description:
//         "Rangamati is called the Lake City of Bangladesh, surrounded by Kaptai Lake, green hills, and tribal communities.",
//       image: "https://i.ibb.co/ZVn3KZj/rangamati.jpg",
//     },
//     {
//       name: "Saint Martin’s Island",
//       description:
//         "Saint Martin’s Island is Bangladesh’s only coral island, known for its crystal-clear water, coconut palms, and serene beauty.",
//       image: "https://i.ibb.co/k2pg3mZ/saintmartin.jpg",
//     },
//     {
//       name: "Kuakata",
//       description:
//         "Kuakata is known as the 'Daughter of the Sea', famous for its panoramic sea beach where one can enjoy both sunrise and sunset.",
//       image: "https://i.ibb.co/q58MSyK/kuakata.jpg",
//     },
//     {
//       name: "Sylhet",
//       description:
//         "Sylhet is a land of tea gardens, rolling hills, and Sufi shrines, offering a mix of nature and spirituality.",
//       image: "https://i.ibb.co/BrWjdbb/sylhet.jpg",
//     },
//   ];

//   const [active, setActive] = useState(0);
//   const [page, setPage] = useState(0);
//   const cardsPerPage = 3;

//   const totalPages = Math.ceil(destinations.length / cardsPerPage);

//   const startIndex = page * cardsPerPage;
//   const visibleDestinations = destinations.slice(
//     startIndex,
//     startIndex + cardsPerPage
//   );

//   const handlePrev = () => {
//     setActive((prev) => (prev - 1 + destinations.length) % destinations.length);
//   };

//   const handleNext = () => {
//     setActive((prev) => (prev + 1) % destinations.length);
//   };

//   const handlePagePrev = () => {
//     setPage((prev) => (prev - 1 + totalPages) % totalPages);
//   };

//   const handlePageNext = () => {
//     setPage((prev) => (prev + 1) % totalPages);
//   };

//   return (
//     <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Background Image with fade transition */}
//       <div className="absolute inset-0">
//         {destinations.map((d, i) => (
//           <div
//             key={i}
//             className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
//               i === active ? "opacity-100" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${d.image})`,
//             }}
//           ></div>
//         ))}
//         <div className="absolute inset-0 bg-black/50"></div>
//       </div>

//       {/* Header */}
//       <header className="relative flex justify-between items-center px-12 py-6 z-10">
//         <div className="text-2xl font-bold flex items-center space-x-2">
//           <span role="img" aria-label="logo">
//             🧳
//           </span>
//           <span>Travel Guru</span>
//         </div>

//         <div className="flex items-center space-x-8">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search your Destination..."
//               className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
//             />
//             <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
//           </div>

//           <nav className="hidden md:flex space-x-6">
//             <a href="#" className="hover:text-yellow-400">
//               News
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Destination
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Blog
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Contact
//             </a>
//           </nav>

//           <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Main Section */}
//       <main className="relative z-10 px-12 py-16 flex flex-col md:flex-row items-start justify-between">
//         <div className="max-w-lg space-y-6">
//           <h1 className="text-6xl font-extrabold drop-shadow-lg">
//             {destinations[active].name}
//           </h1>
//           <p className="text-gray-200 leading-relaxed drop-shadow">
//             {destinations[active].description}
//           </p>
//           <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400 transition">
//             Booking <ArrowRight className="ml-2 w-5 h-5" />
//           </button>
//         </div>

//         {/* Destination Cards (Paginated) */}
//         <div className="flex space-x-6 mt-10 md:mt-0 transition-all duration-500">
//           {visibleDestinations.map((d, i) => {
//             const actualIndex = startIndex + i;
//             return (
//               <div
//                 key={d.name}
//                 className={`relative w-60 h-96 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer ${
//                   actualIndex === active
//                     ? "border-4 border-yellow-400 scale-105"
//                     : "opacity-70 hover:opacity-90"
//                 }`}
//                 onClick={() => setActive(actualIndex)}
//               >
//                 <img
//                   src={d.image}
//                   alt={d.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-lg bg-black/40 py-1">
//                   {d.name}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </main>

//       {/* Slider Controls */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
//         <button
//           onClick={handlePrev}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronLeft />
//         </button>
//         <button
//           onClick={handleNext}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronRight />
//         </button>
//       </div>

//       {/* Pagination Controls for City Cards */}
//       <div className="absolute bottom-10 right-12 flex space-x-4 z-20">
//         <button
//           onClick={handlePagePrev}
//           className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold"
//         >
//           Prev Cities
//         </button>
//         <button
//           onClick={handlePageNext}
//           className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold"
//         >
//           Next Cities
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;


// import React, { useState } from "react";
// import {
//   Search,
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const HomePage = () => {
//   const destinations = [
//     {
//       name: "Cox’s Bazar",
//       description:
//         "Cox’s Bazar is a city, fishing port, and tourism centre famous for its long natural sandy beach.",
//       image: "https://i.ibb.co/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//     },
//     {
//       name: "Sreemangal",
//       description:
//         "Sreemangal is known as the tea capital of Bangladesh, with lush green tea gardens and rainforests.",
//       image: "https://i.ibb.co/XfKWrY9g/sreemangal.jpg",
//     },
//     {
//       name: "Sundarbans",
//       description:
//         "The Sundarbans is the world’s largest mangrove forest and home to the Royal Bengal Tiger.",
//       image: "https://i.ibb.co/qYRyzHXL/pexels-rafid-18974570.jpg",
//     },
//     {
//       name: "Bandarban",
//       description:
//         "Bandarban offers scenic hills, tribal culture, and adventurous trekking trails.",
//       image: "https://i.ibb.co/0QJ3pGc/bandarban.jpg",
//     },
//     {
//       name: "Rangamati",
//       description:
//         "Rangamati is the Lake City of Bangladesh, surrounded by green hills and the Kaptai Lake.",
//       image: "https://i.ibb.co/ZVn3KZj/rangamati.jpg",
//     },
//     {
//       name: "Saint Martin’s Island",
//       description:
//         "Saint Martin’s Island is Bangladesh’s only coral island with crystal-clear water and coconut trees.",
//       image: "https://i.ibb.co/k2pg3mZ/saintmartin.jpg",
//     },
//     {
//       name: "Kuakata",
//       description:
//         "Kuakata, the Daughter of the Sea, is known for watching both sunrise and sunset from the beach.",
//       image: "https://i.ibb.co/q58MSyK/kuakata.jpg",
//     },
//     {
//       name: "Sylhet",
//       description:
//         "Sylhet is a land of tea gardens, rolling hills, and spiritual shrines.",
//       image: "https://i.ibb.co/BrWjdbb/sylhet.jpg",
//     },
//   ];

//   const [active, setActive] = useState(0);
//   const [index, setIndex] = useState(0); // carousel index
//   const cardsPerView = 2.5; // 2 full + 1 half

//   const handlePrev = () => {
//     setIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
//     setActive((prev) => (prev - 1 + destinations.length) % destinations.length);
//   };

//   const handleNext = () => {
//     setIndex((prev) => (prev + 1) % destinations.length);
//     setActive((prev) => (prev + 1) % destinations.length);
//   };

//   return (
//     <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Background Image with fade transition */}
//       <div className="absolute inset-0">
//         {destinations.map((d, i) => (
//           <div
//             key={i}
//             className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
//               i === active ? "opacity-100" : "opacity-0"
//             }`}
//             style={{ backgroundImage: `url(${d.image})` }}
//           ></div>
//         ))}
//         <div className="absolute inset-0 bg-black/50"></div>
//       </div>

//       {/* Header */}
//       <header className="relative flex justify-between items-center px-12 py-6 z-10">
//         <div className="text-2xl font-bold flex items-center space-x-2">
//           <span role="img" aria-label="logo">🧳</span>
//           <span>Travel Guru</span>
//         </div>

//         <div className="flex items-center space-x-8">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search your Destination..."
//               className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
//             />
//             <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
//           </div>

//           <nav className="hidden md:flex space-x-6">
//             <a href="#" className="hover:text-yellow-400">News</a>
//             <a href="#" className="hover:text-yellow-400">Destination</a>
//             <a href="#" className="hover:text-yellow-400">Blog</a>
//             <a href="#" className="hover:text-yellow-400">Contact</a>
//           </nav>

//           <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Main Section */}
//       <main className="relative z-10 px-12 py-16 flex flex-col md:flex-row items-start justify-between">
//         {/* Left Section */}
//         <div className="max-w-lg space-y-6">
//           <h1 className="text-6xl font-extrabold drop-shadow-lg">
//             {destinations[active].name}
//           </h1>
//           <p className="text-gray-200 leading-relaxed drop-shadow">
//             {destinations[active].description}
//           </p>
//           <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400 transition">
//             Booking <ArrowRight className="ml-2 w-5 h-5" />
//           </button>
//         </div>

//         {/* Right: Carousel */}
//         <div className="relative w-[700px] overflow-hidden mt-10 md:mt-0">
//           <div
//             className="flex transition-transform duration-700 ease-in-out"
//             style={{
//               transform: `translateX(-${index * (100 / cardsPerView)}%)`,
//             }}
//           >
//             {destinations.map((d, i) => (
//               <div
//                 key={i}
//                 className="relative flex-shrink-0 w-[280px] h-96 mx-3 rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
//                 onClick={() => setActive(i)}
//               >
//                 <img
//                   src={d.image}
//                   alt={d.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-3 text-center font-bold text-lg">
//                   {d.name}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Controls */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
//         <button
//           onClick={handlePrev}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronLeft />
//         </button>
//         <button
//           onClick={handleNext}
//           className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
//         >
//           <ChevronRight />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;

import React, { useState } from 'react';
import { Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = () => {
  const destinations = [
    {
      name: "Cox’s Bazar",
      description: "Cox’s Bazar is famous for its long natural sandy beach and vibrant tourism.",
      image: "https://i.ibb.co.com/mr3pMqwT/Coxs-Bazar-Beach.jpg",
    },
    {
      name: "Sreemangal",
      description: "The tea capital of Bangladesh, known for its green hills and natural beauty.",
      image: "https://i.ibb.co.com/XfKWrY9g/sreemangal.jpg",
    },
    {
      name: "Sundarbans",
      description: "The world's largest mangrove forest and home of the Royal Bengal Tiger.",
      image: "https://i.ibb.co.com/qYRyzHXL/pexels-rafid-18974570.jpg",
    },
    {
      name: "Bandarban",
      description: "A beautiful hill district with waterfalls, mountains, and tribal culture.",
      image: "https://i.ibb.co.com/RcXX7DL/bandarban.jpg",
    },
    {
      name: "Saint Martin’s Island",
      description: "The only coral island in Bangladesh with turquoise waters and serenity.",
      image: "https://i.ibb.co.com/4YpmWRB/saintmartin.jpg",
    },
    {
      name: "Rangamati",
      description: "Known as the Lake City, surrounded by Kaptai Lake and tribal heritage.",
      image: "https://i.ibb.co.com/4N6BnPY/rangamati.jpg",
    },
    {
      name: "Kuakata",
      description: "A rare place where you can enjoy both sunrise and sunset at sea beach.",
      image: "https://i.ibb.co.com/4Pk4h7S/kuakata.jpg",
    },
    {
      name: "Sylhet",
      description: "Lush green hills, tea gardens, and shrines make Sylhet a must-visit spot.",
      image: "https://i.ibb.co.com/jrW7v5F/sylhet.jpg",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    if (activeIndex < destinations.length - 1) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-700"
        style={{ backgroundImage: `url(${destinations[activeIndex].image})` }}
      ></div>

      {/* Header */}
      <header className="relative flex justify-between items-center px-12 py-6 z-10">
        <div className="text-2xl font-bold flex items-center space-x-2">
          <span role="img" aria-label="logo">🧳</span>
          <span>Travel Guru</span>
        </div>

        <div className="flex items-center space-x-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search your Destination..."
              className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
          </div>

          <nav className="flex space-x-6">
            <a href="#" className="hover:text-yellow-400">News</a>
            <a href="#" className="hover:text-yellow-400">Destination</a>
            <a href="#" className="hover:text-yellow-400">Blog</a>
            <a href="#" className="hover:text-yellow-400">Contact</a>
          </nav>

          <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
            Login
          </button>
        </div>
      </header>

      {/* Main Section */}
      <main className="relative z-10 px-12 py-16">
        <div className="max-w-lg space-y-6">
          <h1 className="text-6xl font-extrabold">{destinations[activeIndex].name}</h1>
          <p className="text-gray-200 leading-relaxed">
            {destinations[activeIndex].description}
          </p>
          <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400">
            Booking <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden mt-16">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${activeIndex * 280}px)`, // Adjusted card width + gap
            }}
          >
            {destinations.map((d, i) => (
              <div
                key={i}
                className={`relative w-[260px] h-[380px] mx-2 rounded-2xl overflow-hidden shadow-lg shrink-0 cursor-pointer transition-all duration-500 ${
                  i === activeIndex ? "border-4 border-yellow-400 scale-105" : "opacity-70"
                }`}
              >
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-lg bg-black/40 py-1">
                  {d.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Controls */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-6 z-20">
        <button
          onClick={handlePrev}
          disabled={activeIndex === 0}
          className={`p-3 rounded-full bg-white/20 hover:bg-white/40 transition ${
            activeIndex === 0 && "opacity-40 cursor-not-allowed"
          }`}
        >
          <ChevronLeft />
        </button>
        <button
          onClick={handleNext}
          disabled={activeIndex === destinations.length - 1}
          className={`p-3 rounded-full bg-white/20 hover:bg-white/40 transition ${
            activeIndex === destinations.length - 1 && "opacity-40 cursor-not-allowed"
          }`}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default HomePage;

// import React, { useState } from "react";
// import { Search, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// const HomePage = () => {
//   const destinations = [
//     {
//       name: "Cox’s Bazar",
//       description:
//         "Cox’s Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach.",
//       image: "https://i.ibb.co.com/mr3pMqwT/Coxs-Bazar-Beach.jpg",
//     },
//     {
//       name: "Sreemangal",
//       description:
//         "Sreemangal is the tea capital of Bangladesh, surrounded by hills, forests, and wildlife.",
//       image: "https://i.ibb.co.com/XfKWrY9g/sreemangal.jpg",
//     },
//     {
//       name: "Sundarbans",
//       description:
//         "The Sundarbans is the world’s largest mangrove forest and home to the Royal Bengal Tiger.",
//       image: "https://i.ibb.co.com/qYRyzHXL/pexels-rafid-18974570.jpg",
//     },
//     {
//       name: "Bandarban",
//       description:
//         "A land of green hills, waterfalls, and tribal culture. One of the most beautiful places in Bangladesh.",
//       image: "https://i.ibb.co.com/RcXX7DL/bandarban.jpg",
//     },
//     {
//       name: "Saint Martin’s Island",
//       description:
//         "The only coral island in Bangladesh, known for its crystal-clear water and natural beauty.",
//       image: "https://i.ibb.co.com/4YpmWRB/saintmartin.jpg",
//     },
//     {
//       name: "Rangamati",
//       description:
//         "Known as the Lake City of Bangladesh, surrounded by Kaptai Lake and hills.",
//       image: "https://i.ibb.co.com/4N6BnPY/rangamati.jpg",
//     },
//     {
//       name: "Kuakata",
//       description:
//         "A unique sea beach where visitors can enjoy both sunrise and sunset.",
//       image: "https://i.ibb.co.com/4Pk4h7S/kuakata.jpg",
//     },
//     {
//       name: "Sylhet",
//       description:
//         "Lush green hills, tea gardens, and the shrine of Hazrat Shah Jalal make Sylhet a must-visit destination.",
//       image: "https://i.ibb.co.com/jrW7v5F/sylhet.jpg",
//     },
//   ];

//   const [active, setActive] = useState(0);

//   const handleNext = () => {
//     if (active < destinations.length - 1) {
//       setActive((prev) => prev + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (active > 0) {
//       setActive((prev) => prev - 1);
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Background */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-60 transition-all duration-700"
//         style={{ backgroundImage: `url(${destinations[active].image})` }}
//       ></div>

//       {/* Header */}
//       <header className="relative flex justify-between items-center px-12 py-6 z-10">
//         <div className="text-2xl font-bold flex items-center space-x-2">
//           <span role="img" aria-label="logo">
//             🧳
//           </span>
//           <span>Travel Guru</span>
//         </div>

//         <div className="flex items-center space-x-8">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search your Destination..."
//               className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
//             />
//             <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
//           </div>

//           <nav className="flex space-x-6">
//             <a href="#" className="hover:text-yellow-400">
//               News
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Destination
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Blog
//             </a>
//             <a href="#" className="hover:text-yellow-400">
//               Contact
//             </a>
//           </nav>

//           <button className="bg-yellow-500 text-black px-5 py-2 rounded-md font-semibold hover:bg-yellow-400">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Main Section */}
//       <main className="relative z-10 px-12 py-16 flex flex-col md:flex-row items-start justify-between">
//         {/* Left Side: Text Info */}
//         <div className="max-w-lg space-y-6">
//           <h1 className="text-6xl font-extrabold">
//             {destinations[active].name}
//           </h1>
//           <p className="text-gray-200 leading-relaxed">
//             {destinations[active].description}
//           </p>
//           <button className="flex items-center bg-yellow-500 text-black px-5 py-3 rounded-md font-semibold hover:bg-yellow-400">
//             Booking <ArrowRight className="ml-2 w-5 h-5" />
//           </button>
//         </div>

//         {/* Right Side: Carousel Cards */}
//         <div className="relative w-[780px] overflow-hidden mt-10 md:mt-0">
//           <div
//             className="flex transition-transform duration-700 ease-in-out"
//             style={{
//               transform: `translateX(-${active * 270}px)`,
//             }}
//           >
//             {destinations.map((d, i) => (
//               <div
//                 key={i}
//                 className={`relative w-[260px] h-[380px] mx-2 rounded-2xl overflow-hidden shadow-lg shrink-0 cursor-pointer transition-all duration-500 ${
//                   i === active
//                     ? "border-4 border-yellow-400 scale-105"
//                     : "opacity-80"
//                 }`}
//                 onClick={() => setActive(i)}
//               >
//                 <img
//                   src={d.image}
//                   alt={d.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-lg bg-black/40 py-1">
//                   {d.name}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </main>

//       {/* Controls */}
//       <div className="absolute bottom-12 right-24 flex space-x-6 z-20">
//         <button
//           onClick={handlePrev}
//           disabled={active === 0}
//           className={`p-3 rounded-full bg-white/20 hover:bg-white/40 transition ${
//             active === 0 && "opacity-40 cursor-not-allowed"
//           }`}
//         >
//           <ChevronLeft />
//         </button>
//         <button
//           onClick={handleNext}
//           disabled={active === destinations.length - 1}
//           className={`p-3 rounded-full bg-white/20 hover:bg-white/40 transition ${
//             active === destinations.length - 1 && "opacity-40 cursor-not-allowed"
//           }`}
//         >
//           <ChevronRight />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HomePage;


import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};
<Carousel responsive={responsive}>
  <div className="w-56 h-56 bg-gray-600">Item 1</div>
  <div className="w-56 h-56 bg-gray-600">Item 2</div>
  <div className="w-56 h-56 bg-gray-600">Item 3</div>
  <div className="w-56 h-56 bg-gray-600">Item 4</div>
</Carousel>;


