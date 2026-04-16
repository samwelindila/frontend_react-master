import React from 'react';
import { BsInstagram } from 'react-icons/bs';
import { FaFacebookF, FaTiktok, FaWhatsapp } from 'react-icons/fa6';

const SocialMedia = () => (
  <div className="app__social">
    <div>
      <a
        href="https://instagram.com/Therezblessed_81"
        target="_blank"
        rel="noopener noreferrer"
      >
        <BsInstagram />
      </a>
    </div>
    <div>
      <a
        href="https://facebook.com/ndilla.samweli"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF />
      </a>
    </div>
    <div>
      <a
        href="https://www.tiktok.com/@nlwalker"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaTiktok />
      </a>
    </div>
    <div>
      <a
        href="https://wa.me/255613374380"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
      </a>
    </div>
  </div>
);

export default SocialMedia;