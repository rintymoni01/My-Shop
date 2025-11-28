import React from 'react';
import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';
import {Link, MemoryRouter} from 'react-router';

const Footer = () => {
    return (
        <div className='pt-10 pb-7'>
            <div className='bg-gray-400 text-black dark:bg-gray-800 dark:text-white pt-2 pb-5 '>
<div>
    <div className='section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-8'>
        {/* logo my name */}
      <div className='md:col-span-2'>
          <h3 className=''><Link to="/"><img className='h-15 w-30' src="/image/rrinty.png" alt="" /></Link></h3>
        <p className='md:mr-12'>The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities</p>
      </div>
       <div>
        <h3 className='text-xl font-semibold mb-4'>Servises</h3>
        <ul className='space-y-2 '>
            <li>
                <Link className='hover:text-orange-500' to="/">Email Marketing</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500' to="/">Campigns</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500' to="/">Branding</Link>
            </li>

        </ul>
    </div>
     <div>
        <h3 className='text-xl font-semibold mb-4'></h3>
        <ul className='space-y-2 '>
            <li>
                <Link className='text-xl font-semibold mb-4' to="/">Fashion Collection</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500' to="/">Westan</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500' to="/">Juyelary</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500' to="/">All</Link>
            </li>

        </ul>
    </div>
     <div>
        <h3 className='text-xl font-semibold mb-4'></h3>
        <ul className='space-y-2 '>
            <li>
                <Link className='text-xl font-semibold mb-4' to="/">Flow Us</Link>
            </li>
             <li>
                <Link className='hover:text-orange-500 flex items-center gap-2' to="/">
                <FaFacebookF/> <span>Facebook</span>
                </Link>
            </li>
             <li>
                <Link className='hover:text-orange-500 flex items-center gap-2' to="/">
              <FaTwitter/> <span>Twitter</span>
                </Link>
            </li>
             <li>
                <Link className='hover:text-orange-500 flex items-center gap-2' to="/">
                <FaInstagram /> <span>Instagram</span>
                </Link>
            </li>

        </ul>
    </div>
    </div>
       {/* copyright */}
     <div className='mt-12 selection-container px-4 flex flex-col sm:flex-row sm:justify-between sm:items-center sm:text-center
         gap-4 text-left text-black dark:bg-gray-800 dark:text-white border-t border-gray-300 pt-4 '>
            <p>Copyright $copy;{new Date().getFullYear( )} </p>
            <div className='flex items-center gap-4'>
                <Link to="/">Terms & Conditions</Link>
                <Link to="/">Privacy Policy</Link>
            </div>
         </div>
</div>
        </div>
     
       
        </div>
    );
};

export default Footer;