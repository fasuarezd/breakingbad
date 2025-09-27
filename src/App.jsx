import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import PersonajesGrid from './components/personajes/PersonajesGrid'
import Header from './components/ui/Header'

const App = () => {

  const [items, setItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {

    const fetchItems = async () => {

      const result = await axios.get('/data/personajes.json')

      setItems(result.data)

      setIsLoading(false)
    }

    fetchItems()

  }, [])



  return (
    <div className='container'>
      <Header />
      <PersonajesGrid isLoading={isLoading} items={items} />
    </div>
  )
}

export default App