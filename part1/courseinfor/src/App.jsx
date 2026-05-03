function App() {
   const course = "Half Stack application development";
   const part1 = {
      name: "Fundamentals of React",
      exercises: 10,
   };
   const part2 = {
      name: "Using props to pass data",
      exercises: 7,
   };
   const part3 = {
      name: "State of a component",
      exercises: 14,
   };
   const parts = [
      {
         name: "Fundamentals of React",
         exercises: 10,
      },
      {
         name: "Using props to pass data",
         exercises: 7,
      },
      {
         name: "State of a component",
         exercises: 14,
      },
   ];

   return (
      <>
         <div>
            <Header course={course} />
            <Parts parts={parts} />
            <Total parts={parts} />
         </div>
      </>
   );
}
function Header(props) {
   console.log(props);
   return <h1>{props.course}</h1>;
}
function Parts({ parts }) {
   return (
      <>
         {parts.map((part) => (
            <p key={part.name}>
               {part.name} {part.exercises}
            </p>
         ))}
      </>
   );
}
function Total({ parts }) {
   const total = parts.reduce((sum, part) => sum + part.exercises, 0);
   return <p>Total number of exercises {total}</p>;
}
export default App;
