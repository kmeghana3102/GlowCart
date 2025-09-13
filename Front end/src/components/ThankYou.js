import React from 'react';
import classes from '../styles/Header.module.css';
import '../styles/landing.css';
import {Link} from 'react-router-dom';

const ThankYou = () => {
  return (
    <div>
   <header className={classes.main}>
        <div className={classes.title}>
          <h1 className="h1-style">
          <Link to="/">GlowKart</Link>
          </h1>
        </div>
    </header>
    <div className="image-container">
      <div className="text-container">
        <h3>Thank you for shopping with us :)</h3>
      </div>
    </div>
    </div>
  )
}

export default ThankYou