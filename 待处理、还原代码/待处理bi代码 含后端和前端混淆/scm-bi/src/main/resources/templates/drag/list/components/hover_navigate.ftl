<script type="text/x-template" id="hoverNavigate">
  <div class="floating-menu">
    <div class="menu-item"><i class="ivu-icon ivu-icon-md-home" @click="toWebsite"></i></div>
    <Divider style="margin: 5px 1px;"></Divider>
    <div class="menu-item"><i class="ivu-icon ivu-icon-ios-more" @mouseover="showLinkData = true"></i></div>
    <ul class="sub-menu" v-show="showLinkData"  @mouseleave="subMenuMouseleave">
      <li v-for="(item,index) in linkData" :key="index" @click="openWindow(item.url)">
        <i :class="'ivu-icon ivu-icon-' +item.icon+ ''"></i><span style="margin-left: 8px">{{item.title}}</span>
      </li>
    </ul>
  </div>
</script>
<script>
    Vue.component('j-hover-navigate', {
        template: '#hoverNavigate',
        data() {
            return {
              showLinkData:false,
              linkData:[
                {
                  title: '帮助中心',
                  icon: 'md-help-circle',
                  url:'https://help.jeecg.com/jimureport/drag.html'
                },
                {
                  title: '下载新版',
                  icon: 'md-cloud-download',
                  url:'  https://www.jimureport.com/download'
                },
                {
                  title: '视频教程',
                  icon: 'logo-youtube',
                  url:'http://www.jimureport.com/doc/video'
                },
                {
                  title: 'BUG反馈',
                  icon: 'logo-github',
                  url:'https://github.com/jeecgboot/JimuReport/issues/new'
                }
              ]
            }
        },
        methods: {
          openWindow: function (url) {
            window.open(url,'_blank');
            this.showLinkData = false
          },
          subMenuMouseleave() {
            this.showLinkData = false
          },
          toWebsite: function () {
            window.open("http://jimureport.com/",'_blank');
          }
        },
    })
</script>
<style scoped>
  .floating-menu {
    display: flex;
    flex-direction: column;
    position: fixed;
    bottom: 40px; /* 距离底部40px */
    right: 20px; /* 距离右侧20px */
    background-color: #fff; /* 背景颜色 */
    color: #17233d; /* 字体颜色 */
    border-radius: 8px; /* 圆角 */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3); /* 阴影效果 */
    z-index: 1000; /* 确保在最上层 */
  }

  .menu-item {
    cursor: pointer; /* 鼠标悬停时显示为手型 */
    transition: background-color 0.3s; /* 平滑过渡效果 */
    font-size: 20px;
    padding: 0px 10px;
  }

  .menu-item:hover{
    background: #F0F8FFFF;
  }

  .sub-menu{
    position: fixed;
    bottom: 40px;
    right: 70px;
    width: 110px;
    height: auto;
    background-color: #fff; /* 背景颜色 */
    color: #17233d; /* 字体颜色 */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3); /* 阴影效果 */
    list-style: none;
  }

  .sub-menu li{
    cursor: pointer;
    padding: 5px 20px;
    font-size: 12px;
  }

  .sub-menu li:first-child{
    padding-top: 10px!important;
  }

  .sub-menu li:hover{
    background: #F0F8FFFF;
  }
</style>