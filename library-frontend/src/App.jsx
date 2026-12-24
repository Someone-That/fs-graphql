import { useState } from 'react'
import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import { useQuery } from '@apollo/client/react'
import { ALL_AUTHORS, ALL_BOOKS, FAVOURITE_GENRE } from './queries'
import LoginForm from './components/LoginForm'
import { useApolloClient } from '@apollo/client/react'
import Notify from './components/Notify'


const App = () => {
  const [token, setToken] = useState(localStorage.getItem('phonebook-user-token'))
  const [errorMessage, setErrorMessage] = useState(null)
  const authorsResult = useQuery(ALL_AUTHORS)
  const booksResult = useQuery(ALL_BOOKS)
  const favouriteGenreResult = useQuery(FAVOURITE_GENRE, {
    skip: !token,
  })
  const [page, setPage] = useState('authors')
  const client = useApolloClient()

  if (authorsResult.loading || booksResult.loading || favouriteGenreResult.loading) {
    return <div>loading...</div>
  }

  const onLogout = () => {
    setToken(null)
    setPage('authors')
    localStorage.clear()
    client.resetStore()
  }

  const notify = (message) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {!token ? (
          <button onClick={() => setPage('login')}>login</button>
        ) : (
          <>
            <button onClick={() => setPage('add')}>add book</button>
            <button onClick={() => setPage('recommendations')}>recommended</button>
            <button onClick={onLogout}>logout</button>
          </>
        )}
      </div>

      <Notify errorMessage={errorMessage} />

      <Authors
        show={page === 'authors'}
        authors={authorsResult.data.allAuthors}
        loggedIn={Boolean(token)}
      />

      <Books
        show={page}
        books={booksResult.data.allBooks}
        favouriteGenre={favouriteGenreResult.data?.me?.favoriteGenre}
      />

      <NewBook show={page === 'add'} />

      <LoginForm
          show={page === 'login'}
          setToken={setToken}
          setError={notify}
          setPage={setPage}
        />
    </div>
  )
}

export default App
