import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [query,Q]=useState("");const [filter,F]=useState("");const [pending,startTransition]=useTransition();const names=["HTML","CSS","React","SQL"];return <><input aria-label="Search" value={query} onChange={e=>{const v=e.target.value;Q(v);startTransition(()=>F(v));}}/>{pending&&<p>Updating…</p>}<ul>{names.filter(n=>n.toLowerCase().includes(filter.toLowerCase())).map(n=><li key={n}>{n}</li>)}</ul></>;}
export default App;
