import 'bootstrap/dist/css/bootstrap.min.css'
import { useMemo } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { Route, Routes, Navigate } from 'react-router-dom'
import { NewNote } from './NewNote'
import { useLocalStorage } from './useLocalStorage'
import { v4 as uuidV4 } from 'uuid'
import { NoteList } from './NoteList'
import { NoteLayout } from './NoteLayout'
import { Note } from './Note'
import { EditNote } from './EditNote'
import { ThemeProvider, useTheme } from './ThemeContext'

export type Note = {
  id: string
} & NoteData

export type NoteData = {
  title: string
  markDown: string
  tags: Tag[]
}

export type Tag = {
  id: string
  label: string
}

export type RawNote = {
  id: string
  title: string
  markDown: string
} & RawNoteData

export type RawNoteData = {
  title: string
  markDown: string
  tagIds: string[]
}

function App() {
  const [notes, setNotes] = useLocalStorage<RawNote[]>("NOTES", [])
  const [tags, setTags] = useLocalStorage<Tag[]>("TAGS", [])

  const notesWithTags = useMemo(() => {
    return notes.map(note => {
      return { ...note, tags: tags.filter(tag => note.tagIds.includes(tag.id)) }
    })
  }, [notes, tags])

  function onCreateNote(data: NoteData) {
    setNotes(prevNotes => {
      return [...prevNotes,
      {
        ...data, id: uuidV4(),
        tagIds: tags.map(tag => tag.id)
      }]
    })
  }


  function onUpdateNote(id: string, { tags, ...data }: NoteData) {
    setNotes(prevNotes => {
      return prevNotes.map(note => {
        if (note.id === id) {
          return { ...note, ...data, tagIds: tags.map(tag => tag.id) }
        } else {
          return note
        }
      })
    })
  }

  function onDeleteNote(id: string) {
    setNotes(prevNotes => {
      return prevNotes.filter(note => note.id !== id)
    })

  }

  function addTag(tag: Tag) {
    setTags(prev => [...prev, tag])
  }

  function updateTag(id: string, label: string) {
    setTags(prevTags => {
      return prevTags.map(tag => {
        if (tag.id === id) {
          return { ...tag, label }
        } else {
          return tag
        }
      })
    })
  }

  function deleteTag(id: string) {
    setTags(prevTags => {
      return prevTags.filter(tag => tag.id !== id)
    })
  }

  return (
    <ThemeProvider>
      <Container className="my-4">
        <Row className="mb-4 align-items-center">
          <Col>
          </Col>
          <Col xs="auto">
            <ThemeToggle />
          </Col>
        </Row>
        <Routes>
          <Route
            path="/"
            element={< NoteList
              notes={notesWithTags}
              availableTags={tags}
              onUpdateTag={updateTag}
              onDeleteTag={deleteTag}
            />} />
          <Route path="/new" element={<NewNote onSubmit={onCreateNote} onAddTag={addTag} availableTags={tags} />} />
          <Route path="/:id" element={<NoteLayout notes={notesWithTags} />}>
            <Route index element={< Note onDelete={onDeleteNote} />} />
            <Route path="edit" element={< EditNote onSubmit={onUpdateNote}
              onAddTag={addTag}
              availableTags={tags} />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Container>
    </ThemeProvider>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <Button variant={theme === "light" ? "dark" : "light"} onClick={toggleTheme}>
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </Button>
  )
}

export default App
