package com.notesuite.controller;

import com.notesuite.entity.Note;
import com.notesuite.entity.Share;
import com.notesuite.entity.enums.Permission;
import com.notesuite.repository.NoteRepository;
import com.notesuite.repository.ShareRepository;
import com.notesuite.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class NoteController {

    private final NoteService noteService;
    private final ShareRepository shareRepository;
    private final NoteRepository noteRepository;

    @GetMapping
    public List<Note> getAllNotes(@RequestParam Long ownerId) {
        return noteService.getAllNotes(ownerId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Note> getNoteById(@PathVariable Long id) {
        return noteService.getNoteById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Note createNote(@RequestBody Note note) {
        return noteService.createNote(note);
    }

    @PutMapping("/{id}")
    public Note updateNote(@PathVariable Long id, @RequestBody Note note) {
        return noteService.updateNote(id, note);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        noteService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/shares")
    public List<Share> getShares(@PathVariable Long id) {
        return shareRepository.findByNoteId(id);
    }

    @PostMapping("/{id}/shares")
    public Share addShare(@PathVariable Long id,
                          @RequestParam String email,
                          @RequestParam Permission permission) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        Share share = Share.builder()
                .note(note)
                .sharedWithUserId(email)
                .permission(permission)
                .build();

        return shareRepository.save(share);
    }

    @DeleteMapping("/shares/{shareId}")
    public void removeShare(@PathVariable Long shareId) {
        shareRepository.deleteById(shareId);
    }

    
}
