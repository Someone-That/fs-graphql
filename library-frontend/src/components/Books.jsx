import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../queries'

const Books = (props) => {
  const [selectedGenre, setSelectedGenre] = useState(null)
  
  const books = props.books
  const genres = [...new Set(books.flatMap((book) => book.genres))]
  
  const result = useQuery(ALL_BOOKS, {
    variables: { genre: props.show === 'recommendations' ? props.favouriteGenre : selectedGenre },
  })
  
  if (props.show !== 'books' && props.show !== 'recommendations') {
    return null
  }

  if (result.loading) return <p>loading</p>
  if (result.error) return <p>{result.error.message}</p>

  const filteredBooks = result.data.allBooks

  return (
    <div>
      <h2>{props.show}</h2>
      {props.show === 'recommendations' ? (
        <p>books in your favorite genre <b>{props.favouriteGenre}</b></p>
      ) : (
        selectedGenre && <p>in genre <b>{selectedGenre}</b></p>
      )}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {filteredBooks.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author.name}</td>
              <td>{book.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {props.show === 'books' && (
        <div>
          <button onClick={() => setSelectedGenre(null)}>all genres</button>
          {genres.map((genre) => (
            <button key={genre} onClick={() => setSelectedGenre(genre)}>
              {genre}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Books
