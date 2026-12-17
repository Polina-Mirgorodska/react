// function ResitItem({ ar }) {
//   return (
//     <li>
//       <h2>{ar.name}</h2>
//       <p>{ar.time}</p>
//       <p>{ar.servings}</p>
//       <p>{ar.calories}</p>
//       <p>{ar.difficulty}</p>
//       <img width="300" src={ar.image} alt={ar.name} />
//     </li>
//   );
// }

// export default ResitItem;


function ResitItem({name, time, servings, calories, difficulty, image}) {
  return (
    <li>
      <h2>{name}</h2>
      <p>{time}</p>
      <p>{servings}</p>
      <p>{calories}</p>
      <p>{difficulty}</p>
      <img width="300" src={image} alt={name} />
    </li>
  );
}

export default ResitItem;