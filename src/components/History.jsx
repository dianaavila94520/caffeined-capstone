function History() {
 return (
  <>
   <div className="section-header">
    <i className="fa-solid fa-timeline"></i>
    <h2>Stats</h2>
   </div>
   <p>Hover for more Information</p>
   <div className="coffee-history">
    {Object.keys(coffeeConsumptionHistory)
     .sort((a, b) => b - a)
     .map((utcTime, indexCoffee) => {
      const coffee = coffeeConsumptionHistory[utcTime];
      const timeSinceConsumption = timeSinceConsumption;
      utcTime;
      const originalAmount = getCaffeineAmount(coffee.name);
      const remainingAmnt = calculateCurrentCaffeineLevel({
       [utcTime]: caffeine,
      });

      const summary = `${
       coffee.name
      } | ${timeSinceConsumption} |  ${originalAmount} mg | 
      $${coffee.cost} |  ${remainingAmnt / originalAmount} mg`;

      return (
       <div key={indexCoffee} title={summary}>
        <i className="fa-solid fa-mug-hot" />
       </div>
      );
     })}
   </div>
  </>
 );
}

export default History;
