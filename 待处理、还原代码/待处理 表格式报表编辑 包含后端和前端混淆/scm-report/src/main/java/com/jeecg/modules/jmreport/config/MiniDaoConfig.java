package com.jeecg.modules.jmreport.config;

import org.jeecgframework.minidao.factory.MiniDaoBeanScannerConfigurer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class MiniDaoConfig {

    @Bean
    public MiniDaoBeanScannerConfigurer miniDaoBeanScannerConfigurer() {
        MiniDaoBeanScannerConfigurer configurer = new MiniDaoBeanScannerConfigurer();
        configurer.setBasePackage("org.jeecg.modules.jmreport.desreport.dao,org.jeecg.modules.drag.dao");
        configurer.setDbType("mysql"); // 根据你使用的数据库类型配置，例如 mysql、oracle 等
        return configurer;
    }
}