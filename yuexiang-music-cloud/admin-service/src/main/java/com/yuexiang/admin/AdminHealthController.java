package com.yuexiang.admin;
import java.util.Map; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/internal/admin") public class AdminHealthController { @GetMapping("/health") public Map<String,String> health(){return Map.of("service","admin-service","status","UP");} }
