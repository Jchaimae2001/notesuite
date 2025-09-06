package com.notesuite.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesuite.entity.PublicLink;


public interface PublicLinkRepository extends JpaRepository<PublicLink, String> {
    Optional<PublicLink> findByNoteId(Long noteId);

}
