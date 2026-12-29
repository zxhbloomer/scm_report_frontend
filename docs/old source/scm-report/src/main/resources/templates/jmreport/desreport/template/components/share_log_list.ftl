<script type="text/x-template" id="share-log-list-template">
  <div>
    <div style="display: flex;justify-content:space-between;margin-left:16px;margin-right: 38px;margin-bottom: 30px">
      <div style="display: flex">
        <i-input v-model="reportName" @keyup.enter.native="loadData"
                 placeholder="输入报表名称，回车搜索"></i-input>
        <i-button style="margin-left: 10px" v-if="selectRowKeys.length > 0" type="primary" icon="md-share" @click="cancelBatchShare">
          取消分享
        </i-button>
      </div>
      <div class="page">
        <Page
                :total="page.total"
                show-total
                show-elevator
                :page-size="page.size"
                show-sizer
                @on-change="handleCurrentChange"
                @on-page-size-change="handleSizeChange"
                size="small">
        </Page>
      </div>
      <div></div>
    </div>
    <div style="padding: 10px 10px" :style="{'max-height':rightHeight +'px','overflow-y':'auto'}">
      <i-table
              size="small"
              style="margin-top: 10px"
              border
              :columns="shareColumns"
              :data="dataSource"
              @on-selection-change="tableSelectChange">
        <template slot-scope="{ row, index }" slot="action">
          <a @click="copyShareLink(row)">
            <Icon type="md-link" style="transform: rotate(-48deg);"/>
            复制链接
          </a>
          <Poptip confirm title="确定要取消分享吗?" transfer @on-ok="cancelShare(row)" placement="bottom">
            <a style="margin-left: 4px">
              <Icon type="ios-close-circle-outline"/>
              取消分享
            </a>
          </Poptip>
        </template>
      </i-table>
    </div>
  </div>
</script>
<script>
    Vue.component('j-share-log-list', {
        template: '#share-log-list-template',
        data() {
            return {
                reportName: "",
                page: { //分页参数
                    page: 1,
                    size: 10,
                    total: 0,
                },
                dataSource: [],
                shareColumns: [
                    {
                        type: 'selection',
                        width: 60,
                    },
                    {
                        title: '报表名称',
                        key: 'reportName',
                    },
                    {
                        title: '分享时间',
                        key: 'lastUpdateTime',
                    },
                    {
                        title: '失效时间',
                        key: 'failureTime',
                    },
                    {
                        title: '操作',
                        width: 200,
                        align: 'center',
                        slot: 'action',
                        fixed: 'right'
                    }
                ],
                selectRowKeys: [],
                rightHeight: window.innerHeight - 220,
            }
        },
        methods: {
            loadData() {
                $http.get({
                    url: api.getSharePageList,
                    data: {
                        pageSize: this.page.size,
                        pageNo: this.page.page,
                        reportName: this.reportName
                    },
                    success: (result) => {
                        if (result && result.records) {
                            this.page.total = result.total;
                            result.records.forEach(item=>{
                                if(!item.status || item.status === '1'){
                                    item['failureTime'] = '已失效';
                                    return true;
                                }
                                item['failureTime'] = this.sameTime(item);
                            })
                            this.dataSource = result.records;
                        } else {
                            this.dataSource = [];
                            this.page.total = 0;
                        }
                    }
                })
            },
            handleSizeChange(val) {
                this.page.size = val;
                this.loadData();
            },
            handleCurrentChange(val) {
                this.page.page = val;
                this.loadData();
            },
            /**
             * table选中
             *
             * @param selection
             */
            tableSelectChange(selection) {
                this.setSelectRowKeys(selection);
            },
            /**
             * 设置选中的key
             *
             * @param selection
             */
            setSelectRowKeys(selection) {
                if (selection && selection.length > 0) {
                    let arr = [];
                    for (const item of selection) {
                        arr.push(item.id);
                    }
                    this.selectRowKeys = arr;
                } else {
                    this.selectRowKeys = [];
                }
            },
            /**
             * 取消分享
             */
            cancelShare(row) {
                let params = {}
                params.id = row.id
                params.status = '1'
                params.reportId = row.reportId
                $http.post({
                    contentType: 'json',
                    url: api.addAndEdit,
                    data: params,
                    success: (res) => {
                        if (res) {
                            this.$Message.success("取消分享成功！")
                            localStorage.removeItem(row.reportId);
                            this.selectRowKeys = [];
                            this.loadData()
                        }
                    }
                })
            },
            /**
             * 批量取消分享
             */
            cancelBatchShare() {
                let selectRowKeys = this.selectRowKeys;
                if (selectRowKeys && selectRowKeys.length > 0) {
                    this.$Modal.confirm({
                        title:'提示',
                        content: '是否取消分享?',
                        onOk: () => {
                            $http.post({
                                url: api.batchCancelShareByIds,
                                data: JSON.stringify({ ids: this.selectRowKeys.join(",") }),
                                contentType: 'json',
                                success: () => {
                                    this.page.page = 1;
                                    this.selectRowKeys = [];
                                    this.loadData();
                                }
                            })
                        }
                    });
                }
            },
            /**
             * 复制分享链接
             */
            copyShareLink(row) {
                if(row.failureTime === '已失效'){
                    this.$Message.warning("已失效，请重新分享！");
                    return;
                }
                let protocol = window.location.protocol;
                let host = window.location.host;
                //update-begin---author:wangshuai ---date:20220215  for：[issues/I4RQSO]配置了customPrePath值，但分享链接中没有/test
                let url = protocol + "//" + host + baseFull;
                let previewUrl = row.previewUrl;
                previewUrl = url + previewUrl;
                let previewLock = row.previewLock;
                let textarea = document.createElement('textarea');
                //update-begin---author:wangshuai ---date:20220315  for：[issues/I4WWKE]分享链接的预览密码能否忽略------------
                textarea.value = "预览地址:  " + previewUrl + " \n"
                //兼容老数据，如果是否分享密码为空的话，也得需要加上预览密码
                //previewLockStatus 密码锁状态(0不存在密码锁，1存在密码锁)
                if ("0" != row.previewLockStatus) {
                    textarea.value = textarea.value + "预览密码:  " + previewLock + "\n"
                }
                textarea.value = textarea.value + "复制预览地址在浏览器打开";
                //update-end---author:wangshuai ---date:20220315  for：[issues/I4WWKE]分享链接的预览密码能否忽略------------
                document.body.appendChild(textarea);
                textarea.select(); // 选择对象;
                document.execCommand("Copy"); // 执行浏览器复制命令
                document.body.removeChild(textarea)
                this.$Message.success('复制成功');
            },
            /**
             * 计算时间
             *
             * @param h
             * @param row
             */
            sameTime(row) {
                let date = new Date();
                if (row.lastUpdateTime) {
                    let lastUpdateTime = new Date(row.lastUpdateTime);
                    if(row.termOfValidity === '1'){
                        return '永久';
                    }
                    //判断是1天还是7天 将当前天数添加到对应的日期
                    if (row.termOfValidity === '3') {
                        date.setDate(lastUpdateTime.getDate() + 1);
                    } else if (row.termOfValidity === '2') {
                        date.setDate(lastUpdateTime.getDate() + 7);
                    }
                    //和当前时间对比 是否已过期 或者 还有几天过期
                   return this.getDiffDay(date);
                }
                return '已失效';
            },
            /**
             * 获取使用时间
             * @param date
             */
            getDiffDay(date) {
                // 计算两个日期之间的天数差值
                let totalDays, diffDate
                let createDate = Date.parse(date);
                let nowDate = new Date().getTime();
                if(createDate < nowDate){
                    return '已失效';
                }
                // 将两个日期都转换为毫秒格式，然后做差
                diffDate = Math.abs(createDate - nowDate)
                // 向上取整
                totalDays = Math.ceil(diffDate / (1000 * 3600 * 24))
                return totalDays + " 天";
            }
        }
    })
</script>