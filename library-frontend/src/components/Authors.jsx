import { ALL_AUTHORS, EDIT_BIRTH } from "../queries"
import { useState } from 'react'
import { useMutation } from '@apollo/client/react'

const Authors = (props) => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')

  const [editAuthor] = useMutation(EDIT_BIRTH, {
      refetchQueries: [{ query: ALL_AUTHORS }],
    })

  if (!props.show) {
    return null
  }

  const submit = async (event) => {
    event.preventDefault()
    const setBornTo = born

    await editAuthor({
      variables: { name, setBornTo: Number(setBornTo) },
    })

    setName('')
    setBorn('')
  }

  const authors = props.authors

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {props.loggedIn && (
        <>
          <h3>Set birthyear</h3>
          <form onSubmit={submit}>
            <div>
              <label>
                name
                <select
                  name="name"
                  value={name}
                  onChange={({ target }) => setName(target.value)}
                >
                  <option value=""></option>
                  {authors.map((a) => (
                    <option value={a.name} key={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <label>
                born
                <input
                  value={born}
                  onChange={({ target }) => setBorn(target.value)}
                />
              </label>
            </div>
            <button type="submit">update author</button>
          </form>
        </>
      )}
    </div>
  )
}

export default Authors
