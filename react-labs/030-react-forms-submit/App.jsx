import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [saved,setSaved]=useState("");return <><form onSubmit={e=>{e.preventDefault();setSaved(new FormData(e.currentTarget).get("course"));}}><label>Course <input name="course" required/></label><button>Save</button></form><p role="status">{saved}</p></>;}
export default App;
