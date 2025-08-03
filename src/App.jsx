import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom";


function App() {
   const [data,setData] = useState('');
   const navigate = useNavigate();
  //  const [searchParams] = useSearchParams();
    const {query=""} = useParams();

   const fun = (e) =>{
    console.log(e.target.value);
    setData(e.target.value)
    navigate(`/${e.target.value}`);
    // navigate(`/?query=${e.target.value}`)
   }

  //  const query = searchParams.get('l')


  return (
    <>
       <input type="text" value={data} onChange={fun}  />
       <h1>{query}</h1>
    </>
  )
}

export default App
