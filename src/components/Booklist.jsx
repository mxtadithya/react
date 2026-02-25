import React from 'react'

function Booklist({ books, deleteBook, editBook, toggleStates, search }) {
    return (
        <div>
            <h1>Book List</h1>
            <table>
                <thead>
                    <tr>
                        <th>Titile</th>
                        <th>Author</th>
                        <th>Isbn</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>
                </thead>
                <tbody>
                    <tr key={Booklist.id}>
                        <td>{Booklist.title}</td>
                        <td>{Booklist.author}</td>
                        <td>{Booklist.isbn}</td>
                        <td>{Booklist.category}</td>
                        <td>
                            <button onClick={() => toggleStates(Booklist.id)}>{books.status}</button>
                        </td>
                        <td>
                            <button onClick={() => editBook(Booklist.book)}>edit</button>

                        </td>
                        <td>
                            <button onClick={() => deleteBook(Booklist.id)}>delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Booklist
