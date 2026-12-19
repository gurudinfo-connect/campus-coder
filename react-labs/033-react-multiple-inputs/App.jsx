import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [form,setForm]=useState({name:"",course:""});const change=e=>{const {name,value}=e.target;setForm(f=>({...f,[name]:value}));};return <><input aria-label="Name" name="name" value={form.name} onChange={change}/><input aria-label="Course" name="course" value={form.course} onChange={change}/><p>{form.name} — {form.course}</p></>;}
export default App;
