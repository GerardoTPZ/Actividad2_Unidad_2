import { useSelector } from 'react-redux';
import Menu from './components/Menu';
import Form from './components/Form';
import Item from './components/Item';

function App() {
  const tasks = useSelector(state => state.tasks);
  const goals = useSelector(state => state.goals);
  const menu = useSelector(state => state.menu);

  const data = menu === 'tasks' ? tasks : goals;

  return (
    <div className="container">
      <h1>To Do List</h1>

      <Menu />
      <Form />

      {data.length === 0 && <p>No hay datos</p>}

      {data.map(item => (
        <Item key={item.id} data={item} />
      ))}
    </div>
  );
}



export default App;