package com.Tasks.project.Controller;

import com.Tasks.project.Entity.Task;
import com.Tasks.project.Service.TaskService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
public class TaskController {

    public final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping("/api/tasks")
    public List<Task> getAllTasks() {
        return taskService.findAll();
    }
    
    @GetMapping("/api/task/{id}")
    public Optional<Task> getTaskById(@PathVariable Long id) {
        return taskService.getTask(id);
    }

    @PostMapping("/api/task")
    public Task addTask(@Valid @RequestBody Task task) {
        return taskService.addTask(task);
    }

    @PutMapping("/api/task/{id}")
    public Task updateTask(@PathVariable Long id, @Valid @RequestBody Task task) {
        return taskService.updateTask(id, task);
    }

    @DeleteMapping("api/task/{id}")
    public void deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
    }
}
