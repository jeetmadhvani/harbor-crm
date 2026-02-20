import Navbar from '../components/common/Navbar'
import TasksHeader from '../components/tasks/TasksHeader'
import TasksList from '../components/tasks/TasksList'
import NewTaskModal from '../components/modals/NewTaskModal'


const Tasks = ({ openNewTaskModal, onNewTaskModalOpen, onNewTaskModalClose, completeTask, tasks, addTask, leads, deleteTask }) => {
    return (
        <div className='min-h-0 flex-1 w-full flex flex-col gap-6'>
            <div className='flex gap-6 h-full'>
                <Navbar />
                <div className='w-full min-h-0 flex flex-col gap-4 flex-1'>
                    <TasksHeader onClick={onNewTaskModalOpen} />
                    <div className='bg-white min-h-0 flex-1 w-full rounded-2xl flex flex-col gap-6 '>
                        <TasksList tasks={tasks} leads={leads} deleteTask={deleteTask} completeTask={completeTask} />
                    </div>
                    <NewTaskModal
                     tasks={tasks} 
                     addTask={addTask} 
                     onNewTaskModalClose={onNewTaskModalClose} 
                     openNewTaskModal={openNewTaskModal}
                     leads={leads} />
                </div>
            </div>
        </div>
    )
}

export default Tasks
