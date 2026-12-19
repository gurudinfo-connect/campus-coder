import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const course={title:"React",hours:12};const {title,hours}=course;return <p>{title}: {hours} hours</p>;}
export default App;
