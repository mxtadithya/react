import React,{useState,useEffect} from "react";

function BookForm({addBook,editBook,updateBook}){

const [book,setBook]=useState({
title:"",
author:"",
isbn:"",
category:"",
status:"Available"
});



useEffect(()=>{

if(editBook){
setBook(editBook);
}

},[editBook]);



const handleChange=(e)=>{

setBook({
...book,
[e.target.name]:e.target.value
});

};



const handleSubmit=(e)=>{

e.preventDefault();

if(editBook){

updateBook(book);

}else{

addBook(book);

}


setBook({
title:"",
author:"",
isbn:"",
category:"",
status:"Available"
});

};



return(

<form onSubmit={handleSubmit}>

<input
name="title"
placeholder="Title"
value={book.title}
onChange={handleChange}
/>

<input
name="author"
placeholder="Author"
value={book.author}
onChange={handleChange}
/>

<input
name="isbn"
placeholder="ISBN"
value={book.isbn}
onChange={handleChange}
/>

<input
name="category"
placeholder="Category"
value={book.category}
onChange={handleChange}
/>


<select
name="status"
value={book.status}
onChange={handleChange}
>

<option>Available</option>
<option>Borrowed</option>

</select>


<button>

{editBook?"Update":"Add"} Book

</button>


</form>

);

}

export default BookForm;