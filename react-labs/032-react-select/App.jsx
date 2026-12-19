import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [course,setCourse]=useState("HTML");return <><label>Course <select value={course} onChange={e=>setCourse(e.target.value)}><option>HTML</option><option>React</option></select></label><p>Selected: {course}</p></>;}
export default App;
