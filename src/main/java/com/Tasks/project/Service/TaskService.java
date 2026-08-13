package com.Tasks.project.Service;

import com.Tasks.project.Entity.Task;
import com.Tasks.project.Repo.TaskRepo;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TaskService {

    public final TaskRepo taskRepo;

    public TaskService(TaskRepo taskRepo) {
        this.taskRepo = taskRepo;
    }

    public List<Task> findAll() {
        return taskRepo.findAll();
    }

    public Optional<Task> getTask(Long id) {
        return taskRepo.findById(id);
    }

    public Task addTask(Task task) {
        return taskRepo.save(task);
    }

    public Task updateTask(Long id, Task task) {
        Optional<Task> existingTask = taskRepo.findById(id);
        if (existingTask.isPresent()) {
            Task dbTask = existingTask.get();
            dbTask.setTitle(task.getTitle());
            dbTask.setDescription(task.getDescription());
            dbTask.setStatus(task.getStatus());
            dbTask.setDueDate(task.getDueDate());
            return taskRepo.save(dbTask);
        } else {
            throw new RuntimeException("Task not found");
        }
    }

    public void deleteTask(Long id) {
        Optional<Task> task = taskRepo.findById(id);
        if (task.isPresent()) {
            taskRepo.deleteById(id);
        } else {
            throw new RuntimeException("Task not found");
        }
    }


}
