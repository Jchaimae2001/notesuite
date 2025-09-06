package com.notesuite.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    private final String SECRET_KEY = "mysecretkeymysecretkeymysecretkey123"; // minimum 32 caractères
    private final Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes());

    public String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10)) // 10h
                .signWith(key, SignatureAlgorithm.HS256)  // ✅ nouvelle syntaxe
                .compact();
    }

    public String extractUsername(String token) {
        return Jwts.parserBuilder()                      // ✅ remplacement parser()
                .setSigningKey(key)                      // ✅ remplacement setSigningKey(String)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
}
