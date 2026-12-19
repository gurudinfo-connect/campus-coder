import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const courses=["HTML","React","SQL","React Native"];
function App(){const [query,Q]=useState("React");const filtered=useMemo(()=>courses.filter(c=>c.toLowerCase().includes(query.toLowerCase())),[query]);return <><input aria-label="Filter" value={query} onChange={e=>Q(e.target.value)}/><ul>{filtered.map(c=><li key={c}>{c}</li>)}</ul></>;}
export default App;
