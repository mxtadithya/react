// import React,{useState,useEffect} from 'react'
// import Bookform from "./components/Bookform"
// import Booklist from "./components/Booklist"

// function App() {
//   const [books,setBooks] = useState([]);
// const [editBook,setEditBook] = useState(null);
// const [search,setSearch] = useState("");
// useEffect(()=>{
// const data = localStorage.getItem("books");
// if(data){
// setBooks(JSON.parse(data));
// }
// },[]);
// useEffect(()=>{
// localStorage.setItem("books",JSON.stringify(books));
// },[books]);
// const addBook=(book)=>{
// setBooks([...books,{...book,id:Date.now()}]);
// }
// const deleteBook=(id)=>{
// setBooks(books.filter(b=>b.id!==id));
// }
// const updateBook=(book)=>{
// setBooks(
// books.map(b=>b.id===book.id?book:b)
// );
// setEditBook(null);
// }
// const toggleStatus=(id)=>{
// setBooks(
// books.map(b=>
// b.id===id
// ?{...b,status:b.status==="Available"?"Borrowed":"Available"}
// :b
// )
// );
// }
// return(
// <div>
// <h1>Library Management</h1>
// <input
// placeholder="Search"
// value={search}
// onChange={(e)=>setSearch(e.target.value)}
// />


// <BookForm
// addBook={addBook}
// editBook={editBook}
// updateBook={updateBook}
// />

// <BookList
// books={books}
// deleteBook={deleteBook}
// editBook={setEditBook}
// toggleStatus={toggleStatus}
// search={search}
// />  
// </div> 
// );  
// }
// export default App

///////////////////////////////////////////////////

// import React,{useMemo} from 'react'
// import react,{useState} from 'react'
// const App =()=>{
//   const[Count,setCount]=useState(0)
//   const[number,setNumber]=useState(1)
//   const doubleNumber=useMemo(()=>{
//     console.log("calculating....")
//     return number *2

//   },[number])
//   console.log("doubleNumber:",doubleNumber);
//   return(
//     <div>
//       <h1>{doubleNumber}</h1>
//       <button onClick={()=>setNumber(number+1)}>increase number</button>
//       <button onClick={()=>setCount(count+1)}>increase count</button>

//     </div>
//   )
// }
// export default App
//////////////

// import React, { useState } from "react";
// import Child from "./components/Child"

// const App = () => {
//   const [count, setCount] = useState(0)
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>increase</button>
//       <Child name="aditya" />
//     </div>

//   )
// }
// export default App
//////////////////////////////////////

// import React, { useMemo} from "react";
//  import { useState } from "react";

//  const App = () => {
//      const [count, setCount] = useState(0)
//      const [number, setNumber] = useState(1)

//      function showSquare(num){
//         console.log("Calculating square...")
//         for(let i = 0; i < 1000000000; i++){}
//         return num * num
//       }

//       const squaredNumber = useMemo(() => showSquare(number), [number])

//       return (
//         <div>
//           <h1>{squaredNumber}</h1>

//           <button onClick={() => setNumber(number + 1)}>Increase Number</button>
//           <button onClick={() => setCount(count + 1)}>Increase Count</button>

//         </div>
//       )
//     }
//     export default App

//////////////////////////////////////////////

// import React, {useCallback ,useState}  from "react";
// import Child from "./components/Child";

// const App = () => {
//   const [count, setCount] = useState(0)
//   const [number,setNumber]= useState(0)

//   const handleChange = useCallback(()=>{
//     console.log("handle change")
//     setNumber(number+1)
//   },[number])
//   return (
//     <div>
//       <h1>count: { count}</h1>
//       <h2>number: { number}</h2>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>
//       <button onClick={handleChange}>increase number</button>
//     <Child handleChange={handleChange}/>
//     </div>
//   )
// }
// export default App

// import React, { useState } from "react";
// import Themecontext from "./contexts/ThemeContext";
// import Home from "./Home";
// import NotAccessContext from "./NotAccessContext"; 
// const App =()=>{
//     const[theme,setTheme]= useState('light')
//     console.log(theme);
//     return(
//         <div 
//         style={{
//           background:theme==='light'?'#000':'#fff',
//           color:theme==='light'?'#000':'#fff'
//         }}
//           className='w-full h-full flex items-center justify-center'>
//             <Themecontext.Provider value={{theme,setTheme}}>
//                 <Home/>
//                 <NotAccessContext/>
//             </Themecontext.Provider>
//         </div>
//     )
// }
// export default App
////////////////////////////////////////////
// import { useContext } from 'react'
// import Home from './Home'
// import ThemeContext from './contexts/ThemeContext'
// const App = () => {
//     const { theme } = useContext(ThemeContext);
//     return (
//         <div
//             style={{
//                 background: theme === "light" ? "#fff" : "#000",
//                 color: theme === "light" ? "#000" : "#fff"
//             }}
//             className='w-screen h-screen  flex items-center justify-center'>
//             <Home />
//         </div>
//     )
// }
// export default App

/////////////////////////////////////////////////////////

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <Navbar />
      <ProductList />
      <Cart />
    </>
  );
}

export default App;
