import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [text,setText]=useState("");return <><label>Notes <textarea value={text} onChange={e=>setText(e.target.value)}/></label><p>{text.length} characters</p></>;}
export default App;
