package com.yuexiang.auth;
import java.util.Map; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/internal/auth") public class AuthHealthController { @GetMapping("/health") public Map<String,String> health(){return Map.of("service","auth-service","status","UP");} }
