package org.jeecg;

import org.jeecg.modules.jmreport.plugin.utils.JmPackDecUtils;
import org.jeecg.modules.jmreport.plugin.utils.JmPackIoUtils;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.security.KeyFactory;
import java.security.spec.X509EncodedKeySpec;

public class ConvertFtl {

    public static void main(String[] args) throws Exception {
        String key = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.pass_pem";
        String key2 = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.clsps_pem";
        String jmreport_desreport_template_components_bar_ph_setting = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.template.components.bar_ph_setting";
        String _const = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\";
//        String file = "F:\\00Project\\00_2023project\\10_wms\\02_后端\\src\\wms\\wms-report-190\\src\\main\\resources\\ftl\\jmreport.desreport.index";

        String jmreport_desreport_authority                                               = "jmreport.desreport.authority";
        String jmreport_desreport_clsps_pem                                               = "jmreport.desreport.clsps_pem";
        String jmreport_desreport_common_resource                                         = "jmreport.desreport.common.resource";
        String jmreport_desreport_common_tj                                               = "jmreport.desreport.common.tj";
        String jmreport_desreport_demo                                                    = "jmreport.desreport.demo";
        String jmreport_desreport_error                                                   = "jmreport.desreport.error";
        String jmreport_desreport_index                                                   = "jmreport.desreport.index";
        String jmreport_desreport_list                                                    = "jmreport.desreport.list";
        String jmreport_desreport_modal                                                   = "jmreport.desreport.modal";
        String jmreport_desreport_pass_pem                                                = "jmreport.desreport.pass_pem";
        String jmreport_desreport_print                                                   = "jmreport.desreport.print";
        String jmreport_desreport_template_components_background_setting                  = "jmreport.desreport.template.components.background_setting";
        String jmreport_desreport_template_components_barcode                             = "jmreport.desreport.template.components.barcode";
//        String jmreport_desreport_template_components_bar_ph_setting                      = "jmreport.desreport.template.components.bar_ph_setting";
        String jmreport_desreport_template_components_bar_series_setting                  = "jmreport.desreport.template.components.bar_series_setting";
        String jmreport_desreport_template_components_bar_setting                         = "jmreport.desreport.template.components.bar_setting";
//        String jmreport_desreport_template_components_bar_vf_setting                      = "jmreport.desreport.template.components.bar_vf_setting";
        String jmreport_desreport_template_components_batch_cell_size_setting             = "jmreport.desreport.template.components.batch_cell_size_setting";
        String jmreport_desreport_template_components_cell_linkage                        = "jmreport.desreport.template.components.cell_linkage";
        String jmreport_desreport_template_components_central_point_setting               = "jmreport.desreport.template.components.central_point_setting";
        String jmreport_desreport_template_components_chart_linkage                       = "jmreport.desreport.template.components.chart_linkage";
        String jmreport_desreport_template_components_data_dictionary                     = "jmreport.desreport.template.components.data_dictionary";
        String jmreport_desreport_template_components_data_filtering                      = "jmreport.desreport.template.components.data_filtering";
        String jmreport_desreport_template_components_data_source_setting                 = "jmreport.desreport.template.components.data_source_setting";

        String jmreport_desreport_template_components_export_jobs_edit                 = "jmreport.desreport.template.components.export_jobs_edit";
        String jmreport_desreport_template_components_export_jobs_list                 = "jmreport.desreport.template.components.export_jobs_list";
        String jmreport_desreport_template_components_export_jobs_logs                 = "jmreport.desreport.template.components.export_jobs_logs";
        String jmreport_desreport_template_components_files_ds_uploader                = "jmreport.desreport.template.components.files_ds_uploader";


        String jmreport_desreport_template_components_find_replace                        = "jmreport.desreport.template.components.find_replace";
        String jmreport_desreport_template_components_footer_help                         = "jmreport.desreport.template.components.footer_help";
        String jmreport_desreport_template_components_function_interpretation             = "jmreport.desreport.template.components.function_interpretation";
        String jmreport_desreport_template_components_funnel_setting                      = "jmreport.desreport.template.components.funnel_setting";
        String jmreport_desreport_template_components_gauge_setting                       = "jmreport.desreport.template.components.gauge_setting";
        String jmreport_desreport_template_components_grid_setting                        = "jmreport.desreport.template.components.grid_setting";
        String jmreport_desreport_template_components_hyperlinks                          = "jmreport.desreport.template.components.hyperlinks";
        String jmreport_desreport_template_components_javabean_setting                    = "jmreport.desreport.template.components.javabean_setting";
        String jmreport_desreport_template_components_jurisdiction                        = "jmreport.desreport.template.components.jurisdiction";
        String jmreport_desreport_template_components_left_category_tree                  = "jmreport.desreport.template.components.left_category_tree";
        String jmreport_desreport_template_components_legend_setting                      = "jmreport.desreport.template.components.legend_setting";
        String jmreport_desreport_template_components_line_setting                        = "jmreport.desreport.template.components.line_setting";
        String jmreport_desreport_template_components_map_setting                         = "jmreport.desreport.template.components.map_setting";
        String jmreport_desreport_template_components_margin_setting                      = "jmreport.desreport.template.components.margin_setting";
        String jmreport_desreport_template_components_match_setting                       = "jmreport.desreport.template.components.match_setting";
        String jmreport_desreport_template_components_maximize_modal                      = "jmreport.desreport.template.components.maximize_modal";
        String jmreport_desreport_template_components_move_folders                        = "jmreport.desreport.template.components.move_folders";
        String jmreport_desreport_template_components_pictorial_setting                   = "jmreport.desreport.template.components.pictorial_setting";
        String jmreport_desreport_template_components_pie_setting                         = "jmreport.desreport.template.components.pie_setting";
        String jmreport_desreport_template_components_primary_sub_report                  = "jmreport.desreport.template.components.primary_sub_report";
        String jmreport_desreport_template_components_print_setting                       = "jmreport.desreport.template.components.print_setting";
        String jmreport_desreport_template_components_qrcode                              = "jmreport.desreport.template.components.qrcode";
//        String jmreport_desreport_template_components_qrcode_quick                        = "jmreport.desreport.template.components.qrcode_quick";
        String jmreport_desreport_template_components_radar_setting                       = "jmreport.desreport.template.components.radar_setting";
        String jmreport_desreport_template_components_scatter_setting                     = "jmreport.desreport.template.components.scatter_setting";
        String jmreport_desreport_template_components_select_input                        = "jmreport.desreport.template.components.select_input";
        String jmreport_desreport_template_components_select_scroll_multiple              = "jmreport.desreport.template.components.select_scroll_multiple";
        String jmreport_desreport_template_components_select_scroll_radio                 = "jmreport.desreport.template.components.select_scroll_radio";
        String jmreport_desreport_template_components_series_setting                      = "jmreport.desreport.template.components.series_setting";
        String jmreport_desreport_template_components_shared_source_list                  = "jmreport.desreport.template.components.shared_source_list";
        String jmreport_desreport_template_components_shared_source_select_table          = "jmreport.desreport.template.components.shared_source_select_table";
        String jmreport_desreport_template_components_share_log_list                      = "jmreport.desreport.template.components.share_log_list";
        String jmreport_desreport_template_components_sql_function_replace                = "jmreport.desreport.template.components.sql_function_replace";
        String jmreport_desreport_template_components_submit_setting                      = "jmreport.desreport.template.components.submit_setting";
        String jmreport_desreport_template_components_title_setting                       = "jmreport.desreport.template.components.title_setting";
        String jmreport_desreport_template_components_tooltip_setting                     = "jmreport.desreport.template.components.tooltip_setting";
        String jmreport_desreport_template_components_tree_select                         = "jmreport.desreport.template.components.tree_select";
        String jmreport_desreport_template_components_tree_select_radio                   = "jmreport.desreport.template.components.tree_select_radio";
        String jmreport_desreport_template_components_view_setting                        = "jmreport.desreport.template.components.view_setting";
        String jmreport_desreport_template_components_xAxis_setting                       = "jmreport.desreport.template.components.xAxis_setting";
        String jmreport_desreport_template_components_yAxis_setting                       = "jmreport.desreport.template.components.yAxis_setting";
        String jmreport_desreport_template_index                                          = "jmreport.desreport.template.index";
        String jmreport_desreport_template_list                                           = "jmreport.desreport.template.list";
        String jmreport_desreport_template_view                                           = "jmreport.desreport.template.view";
        String jmreport_desreport_view                                                    = "jmreport.desreport.view";
        String jmreport_desreport_view_class                                              = "jmreport.desreport.view.class";

//        decryptFtl(key, _const+jmreport_desreport_authority                                     ,jmreport_desreport_authority                                                   );
//        decryptFtl(key, _const+jmreport_desreport_common_resource                               ,jmreport_desreport_common_resource                                             );
//        decryptFtl(key, _const+jmreport_desreport_common_tj                                     ,jmreport_desreport_common_tj                                                   );
//        decryptFtl(key, _const+jmreport_desreport_demo                                          ,jmreport_desreport_demo                                                        );
//        decryptFtl(key, _const+jmreport_desreport_error                                         ,jmreport_desreport_error                                                       );
//        decryptFtl(key, _const+jmreport_desreport_index                                         ,jmreport_desreport_index                                                       );
//        decryptFtl(key, _const+jmreport_desreport_list                                          ,jmreport_desreport_list                                                        );
//        decryptFtl(key, _const+jmreport_desreport_modal                                         ,jmreport_desreport_modal                                                       );
//        decryptFtl(key, _const+jmreport_desreport_print                                         ,jmreport_desreport_print                                                       );
//        decryptFtl(key, _const+jmreport_desreport_template_components_background_setting        ,jmreport_desreport_template_components_background_setting                      );
//        decryptFtl(key, _const+jmreport_desreport_template_components_barcode                   ,jmreport_desreport_template_components_barcode                                 );
//        decryptFtl(key, _const+jmreport_desreport_template_components_bar_series_setting        ,jmreport_desreport_template_components_bar_series_setting                      );
//        decryptFtl(key, _const+jmreport_desreport_template_components_bar_setting               ,jmreport_desreport_template_components_bar_setting                             );
//
//        decryptFtl(key, _const+jmreport_desreport_template_components_batch_cell_size_setting   ,jmreport_desreport_template_components_batch_cell_size_setting                 );
//        decryptFtl(key, _const+jmreport_desreport_template_components_cell_linkage              ,jmreport_desreport_template_components_cell_linkage                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_central_point_setting     ,jmreport_desreport_template_components_central_point_setting                   );
//        decryptFtl(key, _const+jmreport_desreport_template_components_chart_linkage             ,jmreport_desreport_template_components_chart_linkage                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_data_dictionary           ,jmreport_desreport_template_components_data_dictionary                         );
//        decryptFtl(key, _const+jmreport_desreport_template_components_data_filtering            ,jmreport_desreport_template_components_data_filtering                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_data_source_setting       ,jmreport_desreport_template_components_data_source_setting                     );

        decryptFtl(key, _const+jmreport_desreport_template_components_export_jobs_edit       ,jmreport_desreport_template_components_export_jobs_edit                     );
        decryptFtl(key, _const+jmreport_desreport_template_components_export_jobs_list       ,jmreport_desreport_template_components_export_jobs_list                     );
        decryptFtl(key, _const+jmreport_desreport_template_components_export_jobs_logs       ,jmreport_desreport_template_components_export_jobs_logs                     );
        decryptFtl(key, _const+jmreport_desreport_template_components_files_ds_uploader       ,jmreport_desreport_template_components_files_ds_uploader                     );


//        decryptFtl(key, _const+jmreport_desreport_template_components_find_replace              ,jmreport_desreport_template_components_find_replace                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_footer_help               ,jmreport_desreport_template_components_footer_help                             );
//        decryptFtl(key, _const+jmreport_desreport_template_components_function_interpretation   ,jmreport_desreport_template_components_function_interpretation                 );
//        decryptFtl(key, _const+jmreport_desreport_template_components_funnel_setting            ,jmreport_desreport_template_components_funnel_setting                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_gauge_setting             ,jmreport_desreport_template_components_gauge_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_grid_setting              ,jmreport_desreport_template_components_grid_setting                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_hyperlinks                ,jmreport_desreport_template_components_hyperlinks                              );
//        decryptFtl(key, _const+jmreport_desreport_template_components_javabean_setting          ,jmreport_desreport_template_components_javabean_setting                        );
//        decryptFtl(key, _const+jmreport_desreport_template_components_jurisdiction              ,jmreport_desreport_template_components_jurisdiction                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_left_category_tree        ,jmreport_desreport_template_components_left_category_tree                      );
//        decryptFtl(key, _const+jmreport_desreport_template_components_legend_setting            ,jmreport_desreport_template_components_legend_setting                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_line_setting              ,jmreport_desreport_template_components_line_setting                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_map_setting               ,jmreport_desreport_template_components_map_setting                             );
//        decryptFtl(key, _const+jmreport_desreport_template_components_margin_setting            ,jmreport_desreport_template_components_margin_setting                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_match_setting             ,jmreport_desreport_template_components_match_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_maximize_modal            ,jmreport_desreport_template_components_maximize_modal                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_move_folders              ,jmreport_desreport_template_components_move_folders                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_pictorial_setting         ,jmreport_desreport_template_components_pictorial_setting                       );
//        decryptFtl(key, _const+jmreport_desreport_template_components_pie_setting               ,jmreport_desreport_template_components_pie_setting                             );
//        decryptFtl(key, _const+jmreport_desreport_template_components_primary_sub_report        ,jmreport_desreport_template_components_primary_sub_report                      );
//        decryptFtl(key, _const+jmreport_desreport_template_components_print_setting             ,jmreport_desreport_template_components_print_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_qrcode                    ,jmreport_desreport_template_components_qrcode                                  );
//
//        decryptFtl(key, _const+jmreport_desreport_template_components_radar_setting             ,jmreport_desreport_template_components_radar_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_scatter_setting           ,jmreport_desreport_template_components_scatter_setting                         );
//        decryptFtl(key, _const+jmreport_desreport_template_components_select_input              ,jmreport_desreport_template_components_select_input                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_select_scroll_multiple    ,jmreport_desreport_template_components_select_scroll_multiple                  );
//        decryptFtl(key, _const+jmreport_desreport_template_components_select_scroll_radio       ,jmreport_desreport_template_components_select_scroll_radio                     );
//        decryptFtl(key, _const+jmreport_desreport_template_components_series_setting            ,jmreport_desreport_template_components_series_setting                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_shared_source_list        ,jmreport_desreport_template_components_shared_source_list                      );
//        decryptFtl(key, _const+jmreport_desreport_template_components_shared_source_select_table,jmreport_desreport_template_components_shared_source_select_table              );
//        decryptFtl(key, _const+jmreport_desreport_template_components_share_log_list            ,jmreport_desreport_template_components_share_log_list                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_sql_function_replace      ,jmreport_desreport_template_components_sql_function_replace                    );
//        decryptFtl(key, _const+jmreport_desreport_template_components_submit_setting            ,jmreport_desreport_template_components_submit_setting                          );
//        decryptFtl(key, _const+jmreport_desreport_template_components_title_setting             ,jmreport_desreport_template_components_title_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_tooltip_setting           ,jmreport_desreport_template_components_tooltip_setting                         );
//        decryptFtl(key, _const+jmreport_desreport_template_components_tree_select               ,jmreport_desreport_template_components_tree_select                             );
//        decryptFtl(key, _const+jmreport_desreport_template_components_tree_select_radio         ,jmreport_desreport_template_components_tree_select_radio                       );
//        decryptFtl(key, _const+jmreport_desreport_template_components_view_setting              ,jmreport_desreport_template_components_view_setting                            );
//        decryptFtl(key, _const+jmreport_desreport_template_components_xAxis_setting             ,jmreport_desreport_template_components_xAxis_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_components_yAxis_setting             ,jmreport_desreport_template_components_yAxis_setting                           );
//        decryptFtl(key, _const+jmreport_desreport_template_index                                ,jmreport_desreport_template_index                                              );
//        decryptFtl(key, _const+jmreport_desreport_template_list                                 ,jmreport_desreport_template_list                                               );
//        decryptFtl(key, _const+jmreport_desreport_template_view                                 ,jmreport_desreport_template_view                                               );
//        decryptFtl(key, _const+jmreport_desreport_view                                          ,jmreport_desreport_view                                                        );


    }

    public static void decryptFtl(String keyPath, String _filePath, String filename) throws Exception {
        System.out.println("Decrypting: " + _filePath);
        byte[] keyBytes = JmPackIoUtils.readFileToBytes(new File(keyPath));
        byte[] fileBytes = JmPackIoUtils.readFileToBytes(new File(_filePath));
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        // TODO: 解密看看能否导出文件
        byte[] _bytes = JmPackDecUtils.decryptWithKey(fileBytes, keyFactory, keyFactory.generatePublic(new X509EncodedKeySpec(keyBytes)));

        // 将二进制数据写入文件
        try (FileOutputStream fileOutputStream = new FileOutputStream(filename)) {
            fileOutputStream.write(_bytes);
            fileOutputStream.flush();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
