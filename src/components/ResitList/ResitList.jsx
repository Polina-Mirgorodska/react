import ResitItem from "../ResitItem/ResitItem";

// function ResitList({data}) {

//     return (
//         <ul>
//             {data.map((array)=>{

//                 return (

//                     <ResitItem ar={array} key={array.image} />
//                 )
//             })}
//         </ul>
//     )
// }

// export default ResitList

function ResitList({ data }) {
  return (
    <ul>
      {data.map(({ name, time, servings, calories, difficulty, image }) => {
        return (
          <ResitItem
            key={image}
            name={name}
            time={time}
            servings={servings}
            calories={calories}
            difficulty={difficulty}
            image={image}
          />
         
        );
      })}
    </ul>
  );
}

export default ResitList;
