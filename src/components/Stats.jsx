function StatCard(props) {
 const { lg, title, children } = props;
 return (
  <div className={'card stat-card' + lg ? ' col-span-2' : ''}>
   <h4>{title}</h4>
   {children}
  </div>
 );
}

function Stats() {
 const stats = {
  daily_caffeine: 240,
  daily_cost: 2.5,
  total_cost: 340,
 };
 const style = {
  color: statusLevels[low].color,
  background: statusLevels[low].background,
 };
 //  const caffeine_level = calculateCurrentCaffeineLevel(coffeeConsumptionHistory);
 //  const warningLevel =
 //   caffeine_level < statusLevels['low'].maxLevel
 //    ? 'low'
 //    : caffeine_level < statusLevels['moderate'].maxLevel
 //    ? 'moderate'
 //    : caffeine_level < statusLevels['high'].maxLevel
 //    ? 'high'
 //    : '';
 return (
  <>
   <div className="section-header">
    <i className="fa-solid fa-chart-simple"></i>
    <h2>Stats</h2>
   </div>
   <div className="stat-grid">
    <StatCard title="Active Caffeine Level" lg>
     <div className="status">
      <p>
       {/* <span>{caffeine_level}</span> */}
       <span className="stat-text"></span>
      </p>
      <h1 style={style}>Low</h1>
     </div>
     <p>{statusLevels[warningLevel].description}</p>
    </StatCard>
    <StatCard title="Daily Caffeine">
     <p>
      <span className="stat-text">{stats.daily_caffeine}</span>
      mg
     </p>
    </StatCard>
    <StatCard title="Avg # of Coffee">{stats.average_coffees} mg</StatCard>
    <StatCard title="Daily Cost "> $ {stats.daily_cost}</StatCard>
    <StatCard title="Total Cost"> $ {stats.total_cost}</StatCard>
    <table className="stat-table">
     <thead>
      <tr>
       <th>coffe Name</th>
       <th>Number of purchase</th>
       <th> Percentage of Total</th>
      </tr>
     </thead>
     <tbody>
      {getTopthreeCoffees(coffeeConsumptionHistory).map((cofee, cofeeIndex) => {
       return (
        <tr key={cofeeIndex}>
         <td>{cofee.coffeeName}</td>
         <td>{cofee.count}</td>
         <td>{cofee.percentage}</td>
        </tr>
       );
      })}
     </tbody>
    </table>
   </div>
  </>
 );
}
3;

export default Stats;
