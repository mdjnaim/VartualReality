import React from 'react';
import { resourcesLinks } from '../constants';
import { platformLinks } from '../constants';
import { communityLinks } from '../constants';

const Footer = () => {
  return (
    <footer className='mt-20 ml-30 mr-30 border-t py-10 border-neutral-700'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
            <div>
                <h4 className='text-md font-semibold mb-4'>
                    Resources
                </h4>
                <ul className='space-y-2'>
                    {resourcesLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-300 hover:text-white' href={link.href}>
                                {link.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h4 className='text-md font-semibold mb-4'>
                    Platform
                </h4>
                <ul className='space-y-2'>
                    {platformLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-300 hover:text-white' href={link.href}>
                                {link.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h4 className='text-md font-semibold mb-4'>
                    Community
                </h4>
                <ul className='space-y-2'>
                    {communityLinks.map((link, index) => (
                        <li key={index}>
                            <a className='text-neutral-300 hover:text-white' href={link.href}>
                                {link.text}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </footer>
  )
}  

export default Footer;