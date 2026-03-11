import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, removeStudent } from "./slices/studentSlice";

function App() {
  const [inputs, setInputs] = useState({});
  const data = useSelector((state) => state.students);
  const dispatch = useDispatch();
  return (
    <>
      <input
        type="text"
        onChange={(e) => {
          setInputs({ ...inputs, id: e.target.value });
        }}
      />
      <input
        type="text"
        onChange={(e) => {
          setInputs({ ...inputs, name: e.target.value });
        }}
      />
      <input
        type="text"
        onChange={(e) => {
          setInputs({ ...inputs, roll: e.target.value });
        }}
      />
      <button
        onClick={() => {
          dispatch(addStudent(inputs));
        }}
      >
        Add Student
      </button>
      <ul>
        {data.map((stu) => (
          <li>
            {stu.name}{" "}
            <button
              onClick={() => {
                dispatch(removeStudent(stu.id));
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
