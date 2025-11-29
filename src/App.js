import React, { Component } from "react";
import TodoList from "./components/TodoList";
import TodoEditor from "./components/TodoEditor";
import Filter from "./components/Filter";
import Info from "./components/Info";
import todosData from "./todo.json";

class App extends Component {
  state = {
    todos: [],
    filter: "",
  };

  componentDidMount() {
    const saved = localStorage.getItem("todos");

    if (saved) {
      const parsed = JSON.parse(saved);
      this.setState({ todos: parsed });
    } else {
      this.setState({ todos: todosData });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.todos !== this.state.todos) {
      localStorage.setItem("todos", JSON.stringify(this.state.todos));
    }
  }

  addTodo = (text) => {
    const newTodo = {
      id: Math.random().toString(36).slice(2),
      text: text,
      completed: false,
    };

    const updated = [newTodo];
    updated.push(...this.state.todos);

    this.setState({ todos: updated });
  };

  deleteTodo = (id) => {
    const updated = this.state.todos.filter((todo) => {
      if (todo.id !== id) {
        return true;
      }
      return false;
    });

    this.setState({ todos: updated });
  };

  toggleCompleted = (id) => {
    const updated = this.state.todos.map((todo) => {
      if (todo.id === id) {
        return {
          id: todo.id,
          text: todo.text,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    this.setState({ todos: updated });
  };

  handleFilter = (e) => {
    this.setState({ filter: e.target.value });
  };

  getFilteredTodos = () => {
    const todos = this.state.todos;
    const filter = this.state.filter.toLowerCase();

    if (filter === "") {
      return todos;
    }

    const filtered = todos.filter((todo) => {
      const text = todo.text.toLowerCase();

      if (text.includes(filter)) {
        return true;
      }

      return false;
    });

    return filtered;
  };

  render() {
    const todos = this.state.todos;
    const filter = this.state.filter;

    let completedCount = 0;
    todos.forEach((todo) => {
      if (todo.completed === true) {
        completedCount += 1;
      }
    });

    return (
      <div>
        <TodoEditor onSubmit={this.addTodo} />

        <Filter value={filter} onChange={this.handleFilter} />

        <Info total={todos.length} completed={completedCount} />

        <TodoList
          todos={this.getFilteredTodos()}
          onDelete={this.deleteTodo}
          onToggle={this.toggleCompleted}
        />
      </div>
    );
  }
}

export default App;
