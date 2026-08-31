
import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { countries } from '../../data/countries'
import styles from './Form.module.css'
import type { SearchType } from '../../types'
import Alert from '../Alert/Alert'

type FormProps = {
  fetchWeather: (search: SearchType) => Promise<void>
}

export default function Form({ fetchWeather } : FormProps) {


  const [search, setSearch] = useState<SearchType>({
    city:'',
    country:''
  })

  const [alert, setAlert] = useState('')

  const handleChange = (e : ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
    setSearch({
        ...search,
        [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement> ) => {
    e.preventDefault()

    if(Object.values(search).includes('')){
        setAlert('Todos los campos son obligatorios')
        return
    }
    fetchWeather(search)
    setAlert('')
  }


  return (
    <form onSubmit={handleSubmit } className={styles.form}>
        {alert && <Alert>Todos los campos son obligatorios</Alert>}
        <div className={styles.field}>
            <label htmlFor="city">Ciudad:</label>
            <input onChange={handleChange} value={search.city} id="city" type="text" name='city' placeholder='Ciudad' />
        </div>
        <div className={styles.field}>
            <label htmlFor="country">País:</label>
            <select onChange={handleChange} name='country' value={search.country} id="country">
                <option value="">-- Seleccion un País --</option>
                {countries.map((c) => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                ))}
            </select>
        </div>
        <input className={styles.submit} type="submit" value='Consultar Clima' />
    </form>
  )
}
