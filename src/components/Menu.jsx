import { useDispatch } from 'react-redux';
import { setMenu } from '../store/menuSlice';

function Menu() {
  const dispatch = useDispatch();

  return (
    <div className="menu">
      <button onClick={() => dispatch(setMenu('tasks'))}>Tareas</button>
      <button onClick={() => dispatch(setMenu('goals'))}>Metas</button>
    </div>
  );
}

export default Menu;