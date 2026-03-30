import { useState } from "react";

function Toggler() {
const [darkMode, setDarkMode] = useState(false)
    
  return (
    <div className='w-2xl h-1/4 bg-teal-100 dark:bg-violet-600 flex flex-col justify-center items-center shadow-2xl gap-6'>
        <h1 className='text-2xl font-bold dark:text-white text-shadow-olive-800 text-center'>Click to change theme to <br/> <span className="text-sky-500 dark:text-blue-300 text-4xl font-extrabold ">{darkMode ? "Light" : "Dark"}</span><br/> mode</h1>
        <button
         className='py-4 px-8 text-white bg-sky-500 rounded-2xl dark:bg-sky-950 shadow-2xl'
         onClick={
            () => {document.documentElement.classList.toggle("dark");
                setDarkMode(!darkMode)
            }}
         >
            Toggle</button>
    </div>
  )
}

export default Toggler