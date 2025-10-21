import { useState } from "react"
import CharacterCard from "./components/CharacterCard"
import CharacterForm, { names, speciesLi } from "./components/CharacterForm"

export type MyStates = {
  species: number,
  setSpecies: React.Dispatch<React.SetStateAction<number>>,
  name: string,
  setName: React.Dispatch<React.SetStateAction<string>>
}

const App = () => {
  const [species, setSpecies] = useState<number>(Math.floor(Math.random() * speciesLi.length))
  const [name, setName] = useState<string>(names[Math.floor(Math.random() * names.length)])

  return (
    <div>
      <CharacterForm 
        {...{ species, setSpecies, name, setName }} />
      <CharacterCard 
        {...{ species, setSpecies, name, setName }} />
    </div>
  )
}

export default App