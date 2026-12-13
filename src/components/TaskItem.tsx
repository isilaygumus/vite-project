

const TaskItem = (props: TaskItemIF) => {

  
  return (
            
      <div>
            <li>
              <input 
                type="checkbox" 
                checked={props.done} 
                onChange={() => props.onToggle(props.id)}
              />
                {props.title}

                <button onClick={() => props.onDelete?.(props.id)}>
                  delete
                </button>
          </li>
      </div> 
  );
}

interface TaskItemIF {
  id: number;
  title: string;
  done: boolean;
  onToggle: (id: number) => void;
  onDelete?: (id: number) => void;
}

interface Task{
  id: number;
  title: string;
  done: boolean;
}

export default TaskItem;
export type {Task};