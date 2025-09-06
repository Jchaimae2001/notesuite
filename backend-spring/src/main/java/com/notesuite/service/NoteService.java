package com.notesuite.service;

import com.notesuite.entity.Note;
import com.notesuite.entity.NoteTag;
import com.notesuite.entity.PublicLink;
import com.notesuite.entity.Tag;
import com.notesuite.repository.NoteRepository;
import com.notesuite.repository.NoteTagRepository;
import com.notesuite.repository.PublicLinkRepository;
import com.notesuite.repository.TagRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NoteService {
    private final NoteRepository noteRepository;
    private final TagRepository tagRepository;
    private final NoteTagRepository noteTagRepository;
    private final PublicLinkRepository publicLinkRepository;

    public List<Note> getAllNotes(Long ownerId) {
        return noteRepository.findByOwnerId(ownerId);
    }

    public Optional<Note> getNoteById(Long id) {
        return noteRepository.findById(id);
    }

    public Note createNote(Note note) {
        Note savedNote = noteRepository.save(note);

        // Handle tags manually if JSON contains only strings
        if (note.getTags() != null) { // you need to add a transient List<String> in Note for this
            for (String label : note.getTags()) {
                Tag tag = tagRepository.findByLabel(label)
                        .orElseGet(() -> tagRepository.save(Tag.builder().label(label).build()));

                NoteTag noteTag = NoteTag.builder()
                        .note(savedNote)
                        .tag(tag)
                        .build();
                noteTagRepository.save(noteTag);
            }
        }

        return savedNote;
    }

    public Note updateNote(Long id, Note updatedNote) {
    return noteRepository.findById(id)
            .map(note -> {
                note.setTitle(updatedNote.getTitle());
                note.setContentMd(updatedNote.getContentMd());
                note.setVisibility(updatedNote.getVisibility());
                noteRepository.save(note);

                // Remove old NoteTags
                noteTagRepository.deleteAllByNoteId(note.getId());

                // Add new NoteTags
                if (updatedNote.getTags() != null) {
                    for (String label : updatedNote.getTags()) {
                        Tag tag = tagRepository.findByLabel(label)
                                .orElseGet(() -> tagRepository.save(Tag.builder().label(label).build()));

                        NoteTag noteTag = NoteTag.builder()
                                .note(note)
                                .tag(tag)
                                .build();
                        noteTagRepository.save(noteTag);
                    }
                }

                return note;
            })
            .orElseThrow(() -> new RuntimeException("Note not found"));
}


    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }


    public PublicLink createPublicLink(Long noteId, int expiryDays) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        
        PublicLink link = PublicLink.builder()
                .note(note)
                .urlToken(UUID.randomUUID().toString())
                .build();
        
        
        return publicLinkRepository.save(link);
    }

    public void revokePublicLink(Long noteId) {
        PublicLink link = publicLinkRepository.findByNoteId(noteId)
                .orElseThrow(() -> new RuntimeException("No public link found"));
        publicLinkRepository.delete(link);
    }

}
