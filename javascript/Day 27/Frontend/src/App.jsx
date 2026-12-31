import { useState } from "react";
import axios from "axios";
import Sections from "./componants/Sections";
const App = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const res = await axios.get("http://localhost:5000/data")
    console.log(res)
    setData(res.data.data);
  };
  return (<>
    <h1>App</h1>
    <Sections data={data} />
    <button onClick={getData}>Get Data</button>
  </>)
}
export default App;