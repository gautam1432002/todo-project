package com.example.demo.model;

public class Todo {
    private int id;
    private String content;
    private boolean pinned;
    private boolean remembered;

    // Default constructor
    public Todo() {}

    public Todo(int id, String content, boolean pinned, boolean remembered) {
        this.id = id;
        this.content = content;
        this.pinned = pinned;
        this.remembered = remembered;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public boolean isPinned() { return pinned; }
    public void setPinned(boolean pinned) { this.pinned = pinned; }
    public boolean isRemembered() { return remembered; }
    public void setRemembered(boolean remembered) { this.remembered = remembered; }
}