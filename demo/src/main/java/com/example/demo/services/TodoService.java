package com.example.demo.services;

import com.example.demo.model.Todo;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TodoService {

    private List<Todo> list = new ArrayList<>();

    public Todo create(Todo todo) {
        list.add(todo);
        return todo;
    }

    public List<Todo> getList() {
        return list;
    }

    public void delete(int id) {
        list.removeIf(todo -> todo.getId() == id);
    }

    public Todo update(int id, Todo updatedTodo) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).getId() == id) {
                list.set(i, updatedTodo);
                return updatedTodo;
            }
        }
        return null;
    }
}