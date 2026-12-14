import "./styles/App.css";
import { Link, Route, Routes } from "react-router";
import TaskList from "./routes/TaskList";

export default function App() {

  return (
    <Routes>
      <Route path="/" element={<TaskList />} />

      <Route
        path="*"
        element={
          <>
            <h1>404: Page Not Found</h1>
            <Link to={"/"}>get back to Tasks</Link>
          </>
        }
      />
    </Routes>
  );
}
