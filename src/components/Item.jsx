import { useDispatch, useSelector } from 'react-redux';
import { removeTask } from '../store/tasksSlice';
import { removeGoal } from '../store/goalsSlice';

function Item({ data }) {
  const dispatch = useDispatch();
  const menu = useSelector(state => state.menu);

  const handleRemove = () => {
    if (menu === 'tasks') {
      dispatch(removeTask(data.id));
    } else {
      dispatch(removeGoal(data.id));
    }
  };

return (
  <div className="item">
    <p>{data.name} - {data.date}</p>
    <button onClick={handleRemove}>Eliminar</button>
  </div>
);
}

export default Item;