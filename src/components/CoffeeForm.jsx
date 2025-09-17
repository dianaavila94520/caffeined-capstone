import React from 'react';
import { useState } from 'react';
import { coffeOptions } from '../utils';
function CoffeeForm() {
 const [showCoffeeType, setshowCoffeeType] = useState(false);
 const [coffeeSelection, setcoffeeSelection] = useState(null);
 const [coffeeCostSelection, setcoffeeCostSelection] = useState(0);
 const [hours, setHours] = useState(0);
 const [min, setMin] = useState(0);

 function handleSubmitForm() {
  console.log({
   coffeeSelection,
   coffeeCostSelection,
   hours,
   min,
  });
 }

 return (
  <>
   <div className="section-header">
    <i className="fa-solid fa-pencil"></i>
    <h2>Start tracking Today</h2>
   </div>
   <h4>Select Coffee type</h4>
   <div className="coffee-grid">
    {coffeOptions.slice(0, 5).map((option, optionIndex) => {
     return (
      <button
       onClick={() => {
        setcoffeeSelection(option.name);
        setshowCoffeeType(false);
       }}
       key={optionIndex}
       className={
        'button-card' +
        (option.name === coffeeSelection ? ' coffee-button-selected' : '')
       }
      >
       <h4>{option.name}</h4>
       <p>{option.caffeine} mg</p>
      </button>
     );
    })}
    {
     <button
      onClick={() => {
       setshowCoffeeType(true);
       setcoffeeSelection(null);
      }}
      className={
       'button-card' + (showCoffeeType ? 'coffee-button-selected' : '')
      }
     >
      <h4>Other</h4>
      <p>N/A</p>
     </button>
    }
   </div>
   {showCoffeeType && (
    <select
     onChange={(e) => {
      setcoffeeSelection(e.currentTarget.value);
     }}
     name="coffee-list"
     id="coffee-list"
    >
     <option value="null">Select Type</option>
     {coffeOptions.map((option, optionIndex) => {
      return (
       <option key={optionIndex} value={option.name}>
        {option.name} {option.caffeine} (mg)
       </option>
      );
     })}
    </select>
   )}
   <h4>Add the Cost( $)</h4>
   <input
    onChange={(e) => setcoffeeCostSelection(e.currentTarget.value)}
    className="w-full"
    type="number"
    placeholder="4.0"
   />
   <h4>Time Since Consumption</h4>
   <div className="time-entry">
    <div>
     <h4>Hours</h4>
     <select
      onChange={(e) => {
       setHours(e.currentTarget.value);
      }}
      name="hours-select"
      id="hours-select"
     >
      {[
       1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
       21, 22, 23, 24,
      ].map((hrs, hsIndex) => {
       return (
        <option key={hsIndex} value={hrs}>
         {hrs}
        </option>
       );
      })}
     </select>
    </div>
    <div>
     <h4>Mins</h4>
     <select
      onChange={(e) => {
       setMin(e.currentTarget.value);
      }}
      name="mins-select"
      id="mins-select"
     >
      {[0, 5, 10, 15, 25, 30, 35, 45].map((min, minIndex) => {
       return (
        <option key={minIndex} value={min}>
         {min}
        </option>
       );
      })}
     </select>
    </div>
    <button onClick={handleSubmitForm}>Add the Entry</button>
   </div>
  </>
 );
}

export default CoffeeForm;
