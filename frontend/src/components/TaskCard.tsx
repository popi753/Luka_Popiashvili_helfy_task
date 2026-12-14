import type { Task } from "../types/Task";
import { Link } from "react-router";
import PriorityBadge from "./PriorityBadge";

import "../styles/taskCard.css";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <li className="task-card_item">
      <article className="task-card">
        <Link className="task-card_link" to={`/task/${task.id}`}>
          <div className="task-card_top">
            <span className="task-card_number">
              {String(task.id).padStart(2, "0")}
            </span>
            <PriorityBadge priority={task.priority} />
          </div>
          <div className="task-card_content">
            <h2>{task.title}</h2>
            <p title={task.description}>{task.description || "No description provided."}</p>
          </div>
          <div className="task-card_footer">
            <span>{task.completed ? "Done" : "Pending"}</span>
            <span className="task-card_arrow" aria-hidden="true">↗</span>
          </div>
        </Link>
      </article>
    </li>
  );
}
