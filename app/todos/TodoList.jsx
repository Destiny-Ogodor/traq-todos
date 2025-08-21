import { toast } from "sonner";
import TodoCard from "../components/TodoCard";
import TaskProgress from "../components/TaskProgress";

const TodoList = ({ todos }) => {
  if (!todos?.length) {
    return (
      <div className=" text-center space-y-5">
        <h3 className=" text-2xl font-semibold ">
          You don't have any tasks yet
        </h3>
        <p className=" text-2xl font-light mt-2">
          Click on the + button to add one
        </p>
      </div>
    );
  }

  console.log(todos);

  //
  return (
    <div className=" space-y-4">
      <div className=" text-center space-y-5">
        <div>
          <div>percentage</div>

          <div>Search</div>

          <div>Todo List</div>
        </div>

        <TaskProgress />
      </div>

      <div className=" flex flex-col gap-4">
        {todos.map((todo, i) => (
          <TodoCard
            todo={todo}
            key={todo._id}
            i={i}

            // isOpen={openMenuIndex === i}
            // onToggle={() => setOpenMenuIndex(openMenuIndex === i ? null : i)}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
