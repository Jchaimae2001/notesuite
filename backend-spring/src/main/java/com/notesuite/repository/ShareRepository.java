package com.notesuite.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesuite.entity.Share;

public interface ShareRepository extends JpaRepository<Share, Long> {
    List<Share> findByNoteId(Long noteId);
}
