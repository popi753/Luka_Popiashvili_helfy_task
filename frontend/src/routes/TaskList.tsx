import { getTasks} from "../services";
import TaskCard from "../components/TaskCard";
import { useQuery } from "@tanstack/react-query";

import "../styles/taskList.css"

export default function TaskList() {
 
  const { data, isLoading, error, status } = useQuery({
        queryKey: ['taskList'],
        queryFn: getTasks,
        retry: false,
    });


  return (
    <main className="task-page">
      <section className="task-results" >
        <header className="task-results__heading">
          <div>
            <p className="task-results__eyebrow">YOUR WORKSPACE</p>
            <h1 id="tasks-heading">Tasks</h1>
          </div>
          <div className="task-results__actions">
            {status === 'success'  && (
              <span className="task-results__count">
                Showing {data?.tasks.length} of {data?.tasks?.length}
              </span>
            )}
           
          </div>
        </header>

        {error && (
          <div className="task-error" role="alert">
            An unexpected error occurred. Please try again later.
          </div>
        )}

        {isLoading && (
          <div className="task-flex">
            loading ...
          </div>
        )}

        {status === 'success' && data?.tasks &&
          (data?.tasks.length === 0 ? (
            <p className="task-empty">No tasks found.</p>
          ) : (
            <ul className="task-flex">
              {data?.tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </ul>
          ))}
     
      </section>
    </main>
  );
}