package com.yuexiang.music.config;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;
@Configuration public class WebConfig implements WebMvcConfigurer {
 public void addResourceHandlers(ResourceHandlerRegistry r){r.addResourceHandler("/media/**").addResourceLocations("file:./media/");}
}
