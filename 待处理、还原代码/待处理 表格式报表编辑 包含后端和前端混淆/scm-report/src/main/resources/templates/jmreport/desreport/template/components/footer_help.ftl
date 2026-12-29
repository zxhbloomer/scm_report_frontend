<#-- 底部帮助信息 -->
<script type="text/x-template" id="footer-help-template">
  <div>
    <div class="floating-menu" :style="getStyle()">
      <Icon class="ivu-icon ivu-icon-md-home menu-item" size="22" @click="toWebsite"></Icon>
      <Divider></Divider>
      <Dropdown @on-click="helpClick" placement="left-end">
        <a href="javascript:void(0)">
          <Icon class="menu-item ivu-icon ivu-icon-ios-more" size="22" style="color: #17233d"/>
        </a>
        <Dropdown-menu slot="list" size="small" class="layout-footer-help-menu">
          <Dropdown-item name="help" class="rightFontSize">
              <Icon size="14" type="md-help-circle"></Icon>
              帮助中心
          </Dropdown-item>
          <Divider></Divider>
          <Dropdown-item name="video" class="rightFontSize">
              <Icon size="14" type="logo-youtube"></Icon>
              视频教程
          </Dropdown-item>
          <Divider></Divider>
          <Dropdown-item name="download" class="rightFontSize">
              <Icon size="14" type="md-cloud-download"></Icon>
              下载新版
          </Dropdown-item>
          <Divider></Divider>
          <Dropdown-item name="feedback" class="rightFontSize">
              <Icon size="14" type="logo-github"></Icon>
              BUG反馈
          </Dropdown-item>
        </Dropdown-menu>
      </Dropdown>
    </div>
  </div>
</script>
<script>
    Vue.component('j-footer-help', {
        template: '#footer-help-template',
        props: {
            top: {
                type: String,
                default: '0px'
            },
            right: {
                type: String,
                default: '0px'
            },
            bottom: {
                type: String,
                default: ''
            }
        },
        methods: {
            helpClick(value) {
                let url = "";
                if (value === 'help') {
                    url = "https://help.jeecg.com/jimureport/readme.html";
                } else if (value === 'video') {
                    url = "http://www.jimureport.com/doc/video";
                } else if (value === 'download') {
                    url = "http://www.jimureport.com/download";
                } else {
                    url = "https://github.com/jeecgboot/JimuReport/issues/new";
                }
                window.open(url, "_target");
            },
            getStyle() {
                if (this.bottom) {
                    return {'position': 'absolute', 'bottom': this.bottom, 'right': this.right,};
                }
                return {'position': 'absolute', 'top': this.top, 'right': this.right,};
            },
            toWebsite() {
                window.open("http://www.jimureport.com/", "_target");
            }
        }
    })
</script>
<style scoped>
    
    .floating-menu {
        display: flex;
        flex-direction: column;
        /* 背景颜色 */
        background-color: #fff;
        /* 字体颜色 */
        color: #17233d;
        /* 圆角 */
        border-radius: 8px;
        /* 阴影效果 */
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        .menu-item {
            /* 鼠标悬停时显示为手型 */
            cursor: pointer;
            /* 平滑过渡效果 */
            transition: background-color 0.3s;
            font-size: 22px;
            padding: 5px 10px;
        }
        .ivu-divider-horizontal {
            margin: 2px 0 !important;
        }
    }
    .layout-footer-help-menu{
        text-align: left;
    }
    .layout-footer-help-menu .ivu-dropdown-item {
        font-size: 12px !important;
    }

    .layout-footer-help-menu .ivu-dropdown-menu {
        min-width: 80px;
    }
</style>