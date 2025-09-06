package com.notesuite.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.notesuite.entity.PublicLink;
import com.notesuite.service.NoteService;

@RestController
public class PublicController {

    public final NoteService noteService = null;

    @PostMapping("/{id}/public-link")
    public PublicLink createPublicLink(@PathVariable Long id, @RequestParam(required = false) int expiryDays) {
        
        return noteService.createPublicLink(id, expiryDays);
}

@DeleteMapping("/{id}/public-link")
public ResponseEntity<Void> revokePublicLink(@PathVariable Long id) {
    noteService.revokePublicLink(id);
    return ResponseEntity.noContent().build();
}

}
