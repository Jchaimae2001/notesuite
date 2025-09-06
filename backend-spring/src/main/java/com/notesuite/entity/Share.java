package com.notesuite.entity;

import com.notesuite.entity.enums.Permission;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "shares")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Share {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The note being shared
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "note_id", nullable = false)
    private Note note;

    // The user with whom it’s shared
    @Column(name = "shared_with_user_id", nullable = false)
    private String sharedWithUserId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Permission permission;
}
