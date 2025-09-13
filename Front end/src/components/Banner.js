import React from "react";
import "../styles/banner.css";
import classes from '../styles/Header.module.css';
import '../styles/landing.css';
import {Link} from 'react-router-dom';

const Banner = () => {
  return (
    <>
    <header className={classes.main}>
        <div className={classes.title}>
          <h1 className="h1-style">GlowKart</h1>
        </div>
        <nav>
          <button >
          <Link to="/products">Menu</Link>
          </button>
        </nav>
    </header>
    <div className="image-container">
      <div className="text-container">
        <h3>Unlock Your Radiant Glow: Discover Your Skin Type Today!</h3>
        <p>
          Step into the world of skincare mastery with Glowcart, where we
          believe that every journey to flawless skin begins with understanding
          your unique skin type. Are you tired of guessing which products will
          work best for your complexion? Let us guide you through a simple yet
          effective process to unveil your skin's secrets and unlock your inner
          glow!
        </p>
      </div>
    </div>
    </>
  );
};

export default Banner;
