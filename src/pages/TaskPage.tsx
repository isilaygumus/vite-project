import { useState, useEffect } from 'react'
import type {Task} from '../components/TaskItem'
import TaskItem from '../components/TaskItem'
import { api_fetch } from '../services/api';
import { useNavigate } from 'react-router-dom';

const TaskPage = () => {
  
    const [tasks, set_tasks] = useState<Task[]>([]);
    const [loading, set_loading] = useState(true);
    const [error, set_error] = useState<string | null> (null);
    const [task_title, set_task_title] = useState("");
    const navigate = useNavigate();

    const handle_get_tasks = async () => {
        set_error(null);        
        try{
            const response = await api_fetch('/tasks');
            if (!response.ok){
                set_error("gorevler alinamadi");
                return;
            }
            const data = await response.json();
            set_tasks(data);
        }
        catch(err:any){
            if (err instanceof Error){
                set_error(err.message);
            }
        }
        finally{
            set_loading(false);
        }
    }

    const handle_add_task = async () => {
        set_error(null);
        try{
            const response = await api_fetch('/tasks',
            {method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: task_title
            })});

            if (!response.ok){
                set_error("gorev eklenemedi");
                return;
            }

            const data = await response.json();

            set_tasks([...tasks,data]);
            set_task_title('');
        }
        catch(err:any){
            if (err instanceof Error){
                set_error(err.message);
            }
        }
    }

    const handle_delete = async (id: number) => {
        set_error(null);
        try{
            const response = await api_fetch(`/tasks/${id}`,{
                method: 'DELETE'});
            if (!response.ok){
                set_error("gorev silinemedi");
                return;
            }
            set_tasks(tasks.filter((task) => task.id !== id));
        }
        catch(err:any){
            if (err instanceof Error){
                set_error(err.message);
            }
        }
    }

    const handle_change = (e:React.ChangeEvent<HTMLInputElement>) => {
        set_task_title(e.target.value);
    }

    const handle_toggle = async (id: number) => {
        set_error(null);
        try{
        const task = tasks.find((task) => task.id === id);
        if (!task) return;
        const response = await api_fetch(`/tasks/${id}`, 
            {method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                done:!task.done
            })});
   
        if (!response.ok){
            set_error("gorev durumu degistirilemedi");
            return;
        }

        const data = await response.json();

        set_tasks(tasks.map((task) => {
                if (task.id === id){
                    return data;
                }
                return task;
            }))
        }
        catch(err:any){
            if (err instanceof Error){
                set_error(err.message);
            }
        }
    }

    const handle_logout = async () => {
        localStorage.removeItem("token");
        navigate("/");
    }


    useEffect(() => {
        handle_get_tasks();
    }, []);



    return (
        <div>
            <ul>
                {loading && <p>yukleniyor...</p>}
                {error && <p>{error}</p>}
                {tasks.map((task) => (
                    <TaskItem  
                    key = {task.id}
                    id={task.id}
                    title={task.title} 
                    done={task.done} 
                    onToggle={handle_toggle}
                    onDelete={handle_delete}
                />))}
            </ul>

            <input 
            value={task_title} 
            onChange={handle_change} 
            placeholder="görev ekle" 
            /><br></br>

            <button onClick={handle_add_task}>
            görevi ekle
            </button>
            <br></br>
            <button onClick={handle_logout}>
                cikis yap
            </button>
        </div>
    );
}

export default TaskPage;