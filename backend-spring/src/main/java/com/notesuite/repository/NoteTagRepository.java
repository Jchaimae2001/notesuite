package com.notesuite.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesuite.entity.NoteTag;

public interface NoteTagRepository extends JpaRepository<NoteTag, Long> {
    List<NoteTag> findAllByNoteId(Long noteId);
    List<NoteTag> findAllByTagId(Long tagId);
    void deleteAllByNoteId(Long id);
}
