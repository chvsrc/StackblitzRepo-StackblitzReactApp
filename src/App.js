import React, { useState, useEffect } from 'react';
import './style.css';

// --------- ToDoItem Child Component ---------
const ToDoItemChildComponent = (props) => {
  return (
    <>
      {props.item.id} - {props.item.title}
      <button onClick={() => props.updateItem(props.item.title)}>Test</button>
    </>
  );
};

// --------- loadData Service ---------
const loadData = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  if (response.ok) {
    return response.json(); // successful fetch
  }
  throw new Error(`API request failed with status: ${response.status} `);
};

// --------- App Child Component ---------
const App = () => {
  const [todoList, setTodoList] = useState([]);
  const [testData, setTestData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await loadData();
        setTodoList(responseData);
      } catch (err) {
        console.error(err);
        setTodoList([{ id: null, title: err.message }]);
      }
    };

    fetchData();
  }, []);

  const updateItem = (data) => {
    setTestData(data);
  };

  return (
    <div>
      <h1 style={{ display: 'flex', justifyContent: 'center' }}>
        Hello StackBlitz!
      </h1>
      <p>Start editing to see some magic happen :)</p>
      <br />
      <h3>{testData}</h3>
      <br />
      {todoList.map((o) => (
        <li key={o.id}>
          <ToDoItemChildComponent item={o} updateItem={updateItem} />
        </li>
      ))}
      <br />
    </div>
  );
};

export default App;
