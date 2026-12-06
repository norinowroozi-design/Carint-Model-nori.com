
// "use client"
// import Image from 'next/image';
// import Marquee from 'react-fast-marquee'
// export default function Pratice() {
//   const logos =[
//     "/images/product/med.jpeg",
//     "/images/product/men.jpeg",
//     "/images/product/bottle.jpeg",
//     "/images/product/shop.jpeg",
//     "/images/product/med.jpeg",
//     "/images/product/men.jpeg",
//     "/images/product/bottle.jpeg",
//     "/images/product/shop.jpeg",
//     "/images/product/med.jpeg",
//     "/images/product/men.jpeg",
//     "/images/product/bottle.jpeg",
//     "/images/product/shop.jpeg",
    
    
//   ]
//   return(
//    <div className='flex gap-12 min-h-screen justify-center items-center'>
//     <Marquee gradient pauseOnHover speed={30}>
//      {logos.map((logo, index) =>(
//       <div key={index}>
//         <Image src={logo} height={200} width={200} alt='Picture'/>
//       </div>
//      )
    
//     )}
//     </Marquee>

//    </div>
//   );
// }

// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import Image from "next/image";
// import { Menu ,X} from 'lucide-react'


// // list of headers

// const navs = [
//   { id: 1, title: "HOME", href: "/" },
//   { id: 2, title: "SERVICES", href: "/services" },
//   { id: 3, title: "ABOUT", href: "/About" },
//   { id: 4, title: "CONTACT US", href: "/Contact" },
//   { id: 5, title: "LOGIN", href: "/Login" },
//   { id: 6, title: "SEARCH", href: "/Search" },
// ];

// export default function Pratice() {
//   const [menu, setMenu] = useState<boolean>(false)
//   function handleclick (){
//     setMenu(!menu)
//   }
//   const usepath = usePathname();
//   return (
//     <div>
//       {/* before header */}
//       <div className="flex justify-between h-15 pt-5 pl-10 sm:pl-20 pr-20 bg-[#051929]">
//         <motion.div
//           initial={{ x: -300, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="flex text-white"
//         >
//           <div>
//             <Image
//               src={"/images/telephone-white.png"}
//               alt="Phone"
//               height={20}
//               width={20}
//             />
//           </div>
//           <div>
//             <h1 className="ml-3">Call: +93 779875409</h1>
//           </div>
//         </motion.div>
//         <motion.div
//           initial={{ y: -200, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className=" hidden sm:flex text-white"
//         >
//           <div>
//             <Image
//               src={"/images/envelope-white.png"}
//               alt="Phone"
//               height={20}
//               width={20}
//             />
//           </div>
//           <div>
//             <h1 className="ml-3">Email: norinowroozi@email.com</h1>
//           </div>
//         </motion.div>
//         <motion.div
//           initial={{ x: 200, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className=" hidden sm:flex text-white"
//         >
//           <div>
//             <Image
//               src={"/images/location-white.png"}
//               alt="Phone"
//               height={20}
//               width={20}
//             />
//           </div>
//           <div>
//             <h1 className="ml-3">Herat, Afghanistan</h1>
//           </div>
//         </motion.div>
//       </div>
//       {/* main header */}
//       <div className=" flex h-18 w-full justify-between pt-5 pl-10 sm:pl-20 pr-5 sm:pr-20 ">
//         {/* title of header */}
//         <motion.div
//           initial={{ x: -300, opacity: 0, rotate: 0 }}
//           animate={{ x: 0, opacity: 1, rotate: 0 }}
//           transition={{ duration: 2 }}
//           className="flex"
//         >
//           <div>
//             <Image
//               className="mt-1"
//               src={"/images/s3.png"}
//               alt="Logo"
//               height={50}
//               width={50}
//             />
//           </div>
//           <div>
//             <h1 className="font-black text-3xl ml-3">Carint</h1>
//           </div>
//         </motion.div>
//         {/* list of header */}
//         <motion.div
//           initial={{ x: 500, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className=" hidden sm:flex gap-12 mt-1 text-black font-bold  text-[18px]"
//         >
//           {navs.map((h) => (
//             <div className="" key={h.href}>
//               <Link
//                 href={h.href}
//                 className={
//                   usepath === h.href
//                     ? " text-[#00BFE0] underline"
//                     : "hover:text-[#00BFE0] hover:underline"
//                 }
//               >
//                 {h.title}
//               </Link>
//             </div>
//           ))}
//         </motion.div>
//         {/* menu of header for mobile */}
//         <motion.div
//           initial={{ x: 200, opacity: 0, rotate: 0 }}
//           animate={{ x: 0, opacity: 1, rotate: 360 }}
//           transition={{ duration: 1 }}
//           className="sm:hidden"
//         >
//         <button onClick={handleclick}>
//           {menu ? <X size={24}/> : <Menu size={24}/>}
//         </button>
//         </motion.div>
//       </div>
//       {menu &&
//       <motion.div
//       // initial={{ x: 500, opacity: 0 }}
//       // animate={{ x: 0, opacity: 1 }}
//       // transition={{ duration: 1 }}
//       className=" grid pb-5 sm:hidden gap-5 text-end pt-5 pr-5 bg-white text-black font-bold "
//     >
//       {navs.map((h) => (
//         <div className="" key={h.href}>
//           <Link
//             href={h.href}
//             className={
//               usepath === h.href
//                 ? " text-[#00BFE0] underline"
//                 : "hover:text-[#00BFE0] hover:underline"
//             }
//           >
//             {h.title}
//           </Link>
//         </div>
//       ))}
//     </motion.div>}
//     </div>
//   );
// }
// header finish here 


