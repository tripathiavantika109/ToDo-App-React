import { useEffect, useState } from "react";
import { TiTick } from "react-icons/ti";

const Task = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, seteditId] = useState(null);
  const [edittext, setEdittext] = useState("");

   useEffect(()=>{
      try{
        const storedata= localStorage.getItem("tasks");
        const data= storedata? JSON.parse(storedata):[];
        if(Array.isArray(data)) setTasks(data)
      }catch{
          setTasks([])
      }},[])
  
   useEffect(()=>{
   localStorage.setItem("tasks",JSON.stringify(tasks));
   },[tasks])

  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks([...tasks, {task, completed: false }]);
    setTask("");
  };

   const startEdit=(i)=>{
        seteditId(i);
        setEdittext(tasks[i].task);
   }

   const saveEdit=(i)=>{
     const updateTask=[...tasks];
     updateTask[i].task=edittext;
     setTasks(updateTask)
     seteditId(null);
     setEdittext("");
   }
   
   const toggleComplete = (i) => {
    const updatedTask=[...tasks];
    updatedTask[i].completed=!updatedTask[i].completed;
    setTasks(updatedTask);
  };

  const deleteTask = (i) => {
      let copytask=[...tasks]
      copytask.splice(i,1);
      setTasks(copytask);
  };

  let rendertask = <h2 className="text-sm text-cyan-700">No Task Available</h2>;

  if (tasks.length > 0) {
    rendertask = tasks.map((t, i) => {
      return (
        <li key={i}>
          <div className="flex items-center justify-between my-3">
            <div className="flex items-center gap-3 mt-2 ">
              <TiTick
              onClick={()=>toggleComplete(i)}
              className='cursor-pointer text-xl'
               />
             {editId===i?(
             <input
               className='border-b border-black bg-transparent outline-none'
               value={edittext}
               onChange={(e)=>setEdittext(e.target.value)}
             />
             ):(
                 <p className={`text-lg font-semibold text-gray-700 ${t.completed?"line-through text-gray-600":""} `}>{t.task}</p>
             )}
            </div>

            <div className="flex items-center gap-5">
              {editId === i? (
                <button onClick={() => saveEdit(i)}
                className='border-0 bg-zinc-700 px-3 py-1
                rounded-full text-white '>Save</button>
              ) : (
                <button
                  className="border-none bg-gray-600 hover:bg-gray-700 px-4 py-1 rounded-2xl text-white"
                  onClick={()=>startEdit(i)}
                >
                  Edit
                </button>
              )}

              <button
                onClick={()=>deleteTask(i)}
                className="border-0 px-4 p-1 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      );
    });
  }

  return (
      <div className="bg-slate-400 shadow-xl place-self-center max-w-md w-11/12 p-7 flex flex-col min-h-[550px] rounded-2xl">
      <div className="justify-items-center">
        <h1 className="text-3xl font-semibold">To-Do List</h1>
      </div>

      <form className="flex items-center gap-5 mt-4" onSubmit={handleSubmit}>
        <input
          onChange={(e) => {
            setTask(e.target.value);
          }}
          className="bg-transparent border-b border-gray-900 outline-none px-2 py-1 placeholder: text-slate-600"
          type="text"
          value={task}
          placeholder="Add your task ..."
        ></input>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer">
          Add Task
        </button>
      </form>
      <hr className="mt-4 text-gray-600"></hr>
      <div>
        <ul>{rendertask}</ul>
      </div>
    </div>
  );
};

export default Task;
