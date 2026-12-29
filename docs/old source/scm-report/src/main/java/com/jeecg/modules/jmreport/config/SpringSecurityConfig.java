package com.jeecg.modules.jmreport.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.SecurityProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;

/**
 * spring security 配置
 * [TV360X-1884]jimureport-example集成简单的 spring security，设置登录账号密码
 * @Author chenrui
 * @Date 2024-07-23
 */
@Configuration
@EnableWebSecurity
public class SpringSecurityConfig {

    @Autowired
    private SecurityProperties securityProperties;

    @Autowired
    ViewPageAuthorizationManager viewPageAuthorizationManager;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        // 禁用 CSRF
        http.csrf(csrf -> csrf.disable());
        http.authorizeHttpRequests(authz -> authz
                .requestMatchers("/login/**").permitAll()
                // 放过静态资源
                .requestMatchers("/jmreport/cdn/**",
                        "/jmreport/desreport_/**").permitAll()
                // 放过静态资源-仪表盘
                .requestMatchers("/drag/lib/*/*.css",
                        "/drag/lib/*/*.js",
                        "/drag/lib/*/*.png",
                        "/drag/*/*.ico").permitAll()
                // 不需要登录的接口
                .requestMatchers("/jmreport/excelQueryByTemplate",
                        "/jmreport/query/report/folder/template",
                        "/jmreport/img/**",
                        "/jmreport/download/image",
                        "/jmreport/verificationToken",
                        "/jmreport/link/queryByIds",
                        "/jmreport/test/getUserMsg",
                        "/jmreport/test/getOrder",
                        "/jimureport/test/**",
                        "/jmreport/auto/export/download/**").permitAll()
                // 分享页面
                .requestMatchers("/jmreport/shareView/**",
                        "/jmreport/exportPdfStream",
                        "/jmreport/exportAllExcelStream",
                        "/jmreport/checkParam/**",
                        "/jmreport/share/verification",
                        "/jmreport/getQueryInfo",
                        "/jmreport/show",
                        "/jmreport/addViewCount/**").permitAll()
                // 仪表盘分享页面
                .requestMatchers("/drag/share/view/**",
                        "/drag/page/queryById",
                        "/drag/page/addVisitsNumber",
                        "/drag/page/queryTemplateList",
                        "/drag/onlDragDatasetHead/getAllChartData",
                        "/drag/onlDragDatasetHead/getTotalData",
                        "drag/mock/json/**",
                        "drag/getImageBase64/**").permitAll()

                // view页面
                .requestMatchers("/jmreport/view/**").access(viewPageAuthorizationManager)
                .anyRequest().authenticated()
        );
        // 设置表单登录
        http.formLogin(form -> form
                .loginPage("/login/login.html")
                .loginProcessingUrl("/login")
                .successHandler(new CustomLoginSuccessHandler())
                .permitAll()
        );
        // 添加自定义的 Filter
        http.addFilterBefore(new ApiSecurityConfigFilter(), BasicAuthenticationFilter.class);
        // 设置登出
        http.logout(logout -> logout
                .invalidateHttpSession(true)
                .clearAuthentication(true)
                .permitAll()
        );
        // 开放iframe访问限制
        http.headers(headers -> headers.frameOptions(frameOptions -> frameOptions.disable()));

        // 会话管理配置
        http.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.ALWAYS));

        // 配置认证方式
        http.userDetailsService(userDetailsService());

        return http.build();
    }

    @Bean
    public UserDetailsService userDetailsService() {
        SecurityProperties.User userProps = securityProperties.getUser();
        UserDetails user = User.withUsername(userProps.getName())
                .password(passwordEncoder().encode(userProps.getPassword()))
                .roles(userProps.getRoles().toArray(new String[0]))
                .build();
        return new InMemoryUserDetailsManager(user);
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
