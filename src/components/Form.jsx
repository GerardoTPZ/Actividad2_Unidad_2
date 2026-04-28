import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../store/tasksSlice';
import { addGoal } from '../store/goalsSlice';

function Form() {
  const nameRef = useRef();
  const dateRef = useRef();

  const dispatch = useDispatch();
  const menu = useSelector(state => state.menu);

  const handleSubmit = () => {
    const name = nameRef.current.value;
    const date = dateRef.current.value;

    if (!name || !date) return;

    const newItem = {
      id: Date.now(),
      name,
      date
    };

    if (menu === 'tasks') {
      dispatch(addTask(newItem));
    } else {
      dispatch(addGoal(newItem));
    }
  };

return (
  <div className="form">
    <input ref={nameRef} placeholder="Nombre" />
    <input ref={dateRef} type="date" />
    <button onClick={handleSubmit}>Agregar</button>
  </div>
);
}

export default Form;