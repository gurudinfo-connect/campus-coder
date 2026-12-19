import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const courses=[{id:1,title:"React"},{id:2,title:"Next.js"}];return <ul>{courses.map(c=><li key={c.id}>{c.title}</li>)}</ul>;}
export default App;
