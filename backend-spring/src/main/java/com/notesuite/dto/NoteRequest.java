package com.notesuite.dto;

import java.util.List;

public class NoteRequest {
    private String title;
    private String content;
    private List<String> tags;
    private boolean publicNote;

    // Getters et setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }

    public boolean isPublicNote() { return publicNote; }
    public void setPublicNote(boolean publicNote) { this.publicNote = publicNote; }
}
