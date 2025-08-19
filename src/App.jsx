import './App.css'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import { Button } from '@mui/material'
import { useState } from 'react'

function App() {
  let date = Date()
  const [value, setValue] = useState(dayjs(date))

  const handleClick = () => {
    alert(`Your appointment has been booked on${value}`)
  }

  return (
    <div className='App'>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker 
        value={value}
        onChange={(newValue) => setValue(newValue)}/>
      </LocalizationProvider>
      <Button onClick={handleClick} variant='container' className='but'>BOOK AN APPOINTMENT</Button>
    </div>
  )
}

export default App
