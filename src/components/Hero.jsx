import React from 'react';

function Hero() {
 return (
  <>
   <h1>
    Coffee tracking fo Coffee
    <abbr title="An Enthusiast or devotee"> Fiends</abbr>
   </h1>
   <div className="benefits-list">
    <h3 className="font-bolder ">
     Try <span className="text-gradient">Caffeind</span> and Start ...
    </h3>
    <p>Try every Coffee </p>
    <p>Measuring your Blood caffein levels</p>
    <p>Costing and Quantifying your Addiction</p>
   </div>
   <div className="card info-card">
    <div>
     <i className="fa-solid fa-circle-info"></i>
     <h3>Did You Know?</h3>
    </div>
    <h5>That caffein&apos;s half-life is about 5 hours?</h5>
    <p>
     This means that after hours ,half the caffein you consumed s still in your
     sytem,keeping you alter longer!So f you drink a cup of coffe with 200mg of
     cafffein, 5 hours later you&apos;ll still have about 100mg of caffein in
     your System.
    </p>
   </div>
  </>
 );
}

export default Hero;
