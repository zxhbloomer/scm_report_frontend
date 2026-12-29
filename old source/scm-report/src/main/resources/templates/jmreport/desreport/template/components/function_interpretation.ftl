<style>
  .jimu-icon{
      cursor: pointer;
      float: right;
  }
  .jimu-tooltip{
      float: right;
  }
  .interpretation .reg-keyword{
      color: #66A056;
      font-weight: 500;
  }
</style>

<script type="text/x-template" id="function-interpretation">
  <div>
     <#--begin 常用函数-->
     <div v-if="text=='SUM'" class="interpretation">
        <p>函数描述： 对可单元格或集合表达式求和</p>
        <p>示例：</p>
        <p>例1：=<span class="reg-keyword">SUM</span>(C6),对C6单元格或数据集合求和</p>
        <p>例2：=<span class="reg-keyword">SUM</span>(A6,C6)，对A6和C6单元格求和</p>
        <p>例3：=<span class="reg-keyword">SUM</span>(A6:C6)，对A6到C6单元格求和
          <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
          </Tooltip>
        </p>
     </div>
    <div v-if="text=='AVERAGE'" class="interpretation">
      <p>函数描述： 对可单元格或集合表达式求平均值</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">AVERAGE</span>(C6),对C6单元格或数据集合求平均值</p>
      <p>例2：=<span class="reg-keyword">AVERAGE</span>(A6,C6)，对A6和C6单元格计算平均值</p>
      <p>例3：=<span class="reg-keyword">AVERAGE</span>(A6:C6)，对A6到C6单元格计算平均值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='MAX'" class="interpretation">
      <p>函数描述： 对可单元格或集合表达式求最大值</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">MAX</span>(C6),对C6单元格或数据集合求最大值</p>
      <p>例2：=<span class="reg-keyword">MAX</span>(A6,C6)，对A6和C6单元格计算最大值</p>
      <p>例3：=<span class="reg-keyword">MAX</span>(A6:C6)，对A6到C6单元格计算最大值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='MIN'" class="interpretation">
      <p>函数描述： 对可单元格或集合表达式求最小值</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">MIN</span>(C6),对C6单元格或数据集合求最小值</p>
      <p>例2：=<span class="reg-keyword">MIN</span>(A6,C6)，对A6和C6单元格计算最小值</p>
      <p>例3：=<span class="reg-keyword">MIN</span>(A6:C6)，对A6到C6单元格计算最小值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ROW'" class="interpretation">
      <p>函数描述： 实现自增序号</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ROW</span>()，单个数据集直接写即可进行自增序号</p>
      <p>例2：=<span class="reg-keyword">ROW</span>(1) =<span class="reg-keyword">ROW</span>(2)，多个列表需要行号，需要设置一个数字参数区分计数器
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='COUNTNZ'" class="interpretation">
      <p>函数描述： 对单元格计算出非零元素的个数</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">COUNTNZ</span>(C3),对C3单元格或数据集合计算出非零元素的个数</p>
      <p>例2：=<span class="reg-keyword">COUNTNZ</span>(C3,D3)，对C3和D3单元格计算出非零元素的个数</p>
      <p>例3：=<span class="reg-keyword">COUNTNZ</span>(B3:D3)，对B3到D3单元格计算出非零元素的个数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(0)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--end 常用函数-->

    <#--begin 条件函数-->
    <div v-if="text=='CASE'" class="interpretation">
      <p>函数描述： 对数据进行判断显示</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">CASE</span>(1>2,1,2),最终结果为1</p>
      <p>例2：=<span class="reg-keyword">CASE</span>('1'=='1','男','女')</p>
      <p>最终结果为男，字符串需要加上单引号或者双引号
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(1)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='IF'" class="interpretation">
      <p>函数描述：对数据进行判断显示</p>
      <p>示例：</p>
      <p>=(let sex= '1'; </p>
      <p>if(sex== '1'){'男'}</p>
      <p><span style="color: red">elsif</span>(sex== '2'){'女'}</p>
      <p>else{'未知'})
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(1)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
      <#--end 基本函数-->

      <#--begin 日期函数-->
    <div v-if="text=='DATE'" class="interpretation">
      <p>函数描述：将字符串转换成日期型数据</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DATE</span>('1982-08-09')</p>
      <p>返回日期：1982-08-09 00:00:00
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='TIME'" class="interpretation">
      <p>函数描述：将字符串转换成时间型数据</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">TIME</span>('1982-08-09 10:20:30')</p>
      <p>返回时间：10:20:30
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <!-- update-begin---author:chenrui ---date:20231228  for：[QQYUN-7433]日期函数支持小时显示---------- -->
    <div v-if="text=='HOUR'" class="interpretation">
      <p>函数描述：从日期型数据中获得小时信息;当返回值是各位数(如: 01)时会去零为:1</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">HOUR</span>('1972-11-11 14:10:10')</p>
      <p>返回：14</p>
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='HOUR2'" class="interpretation">
      <p>函数描述：从日期型数据中获得小时信息</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">HOUR2</span>('1972-11-11 14:10:10')</p>
      <p>返回：14</p>
      <Tooltip  content="文档" placement="left" class="jimu-tooltip">
        <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
      </Tooltip>
      </p>
    </div>
    <!-- update-end---author:chenrui ---date:20231228  for：[QQYUN-7433]日期函数支持小时显示---------- -->
    <#-- update-begin---author:chenrui ---date:20241217  for：[QQYUN-10347]【客户 积木报表】表达式添加minute() 分钟---------- -->
    <div v-if="text=='MINUTE'" class="interpretation">
      <p>函数描述：从日期型数据中获得分钟信息;当返回值是个位数(如: 01)时会去零为:1</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">MINUTE</span>('1972-11-11 14:09:10')</p>
      <p>返回：9</p>
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='MINUTE2'" class="interpretation">
      <p>函数描述：从日期型数据中获得分钟信息</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">MINUTE2</span>('1972-11-11 14:09:10')</p>
      <p>返回：09</p>
      <Tooltip  content="文档" placement="left" class="jimu-tooltip">
        <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
      </Tooltip>
      </p>
    </div>
    <#-- update-end---author:chenrui ---date:20241217  for：[QQYUN-10347]【客户 积木报表】表达式添加minute() 分钟---------- -->
    <div v-if="text=='NOW'" class="interpretation">
      <p>函数描述：获得系统此刻的日期时间</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">NOW</span>() 返回：1627294758092
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='YEAR'" class="interpretation">
      <p>函数描述：从日期型数据中获得年信息</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">YEAR</span>('1972-11-08 10:20:30') 返回：1972
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='MONTH'" class="interpretation">
      <p>函数描述：取得指定日期所在的月份;当返回值是各位数(如: 01)时会去零为:1</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">MONTH</span>('1972-11-08 10:20:30')</p>
      <p>返回：11
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='MONTH2'" class="interpretation">
      <p>函数描述：取得指定日期所在的月份;</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">MONTH2</span>('1972-11-08 10:20:30')</p>
      <p>返回：11
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DAY'" class="interpretation">
      <p>函数描述：从日期型数据中获得该日在本月中是几号;当返回值是各位数(如: 01)时会去零为:1</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DAY</span>('2012-04-16 10:52:16') 返回：16
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DAY2'" class="interpretation">
      <p>函数描述：从日期型数据中获得该日在本月中是几号</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DAY2</span>('2012-04-16 10:52:16') 返回：16
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='AGE'" class="interpretation">
      <p>函数描述：计算两个时间间隔的整年数</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">AGE</span>("19800227","yyyyMMdd",3)</p>
      <p>结果为27
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='NOWSTR'" class="interpretation">
      <p>函数描述：返回当前时间字符串</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">NOWSTR</span>()</p>
      <p>返回结果 2021-07-28 16:31:30
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(2)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--end 日期函数-->

    <#--begin 数学函数-->
    <div v-if="text=='RAND'" class="interpretation">
      <p>函数描述：取得0-1.0之间的一个随机数</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">RAND</span>() 获得[0, 1.0)之间的一个随机数</p>
      <p>例2：=<span class="reg-keyword">RAND</span>()*100 获得[0, 100)之间的一个随机浮点数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ROUND'" class="interpretation">
      <p>函数描述：对数据在指定位置上进行截取，剩余部分四舍五入</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ROUND</span>(3451251.274,0) 返回：3451251.0</p>
      <p>例2：=<span class="reg-keyword">ROUND</span>(3451251.274,1) 返回：3451251.3"</p>
      <p>例3：=<span class="reg-keyword">ROUND</span>(3451251.274,-1) 返回：3451250.0
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ABS'" class="interpretation">
      <p>函数描述：计算参数的绝对值</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ABS</span>(-3245.54) </p>
      <p>返回：3245.54</p>
      <p>例2：=<span class="reg-keyword">ABS</span>(-987) 返回：987
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='FLOOR'" class="interpretation">
      <p>函数描述：对数据在指定位置上进行截取，剩余部分只要有值全舍去</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">FLOOR</span>(3451231.234,0)</p>
      <p>返回：3451231.0</p>
      <p>例2：=<span class="reg-keyword">FLOOR</span>(3451231.234,-1)</p>
      <p>返回：3451230.0</p>
      <p>例3：=<span class="reg-keyword">FLOOR</span>(3451231.234,1)</p>
      <p>返回：3451231.2
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='CEIL'" class="interpretation">
      <p>函数描述：对数据在指定位置上进行截取，剩余部分只要有值就进位</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">CEIL</span>(3450001.004,0)</p>
      <p>返回：3450002.0</p>
      <p>例2：=<span class="reg-keyword">CEIL</span>(3450001.004,-1)</p>
      <p>返回：3450010.0</p>
      <p>例3：=<span class="reg-keyword">CEIL</span>(3450001.004,1)</p>
      <p>返回：3450001.1
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='TRUNC'" class="interpretation">
      <p>函数描述：对数据取整</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">TRUNC</span>(11.11) 返回：11</p>
      <p>例2：=<span class="reg-keyword">TRUNC</span>(-11.99) 返回：-11
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='VAILD'" class="interpretation">
      <p>函数描述：保留有效数据位数</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">VAILD</span>(1224.54,3)</p>
      <p>返回：1220</p>
      <p>例2：=<span class="reg-keyword">VAILD</span>(1224.54,4)</p>
      <p>返回：1225</p>
      <p>例3：=<span class="reg-keyword">VAILD</span>(0.0325,2)</p>
      <p>
        返回：0.033
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(3)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
      <#--end 数学函数-->

      <#--begin 字符串函数-->
    <div v-if="text=='CHAR'" class="interpretation">
      <p>函数描述：根据给定的unicode编码或者ascii码取得其对应的字符</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">CHAR</span>(22269)返回：'国'</p>
      <p>例2：=<span class="reg-keyword">CHAR</span>(101)返回：'e'
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='CNMONEY'" class="interpretation">
      <p>函数描述：对数据取整</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">CNMONEY</span>(1.232)返回：壹元贰角叁分</p>
      <p>例2：=<span class="reg-keyword">CNMONEY</span>(1.232,'b')返回：壹佰贰拾叁元贰角整
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='CONCAT'" class="interpretation">
      <p>函数描述：对字符传进行拼接</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">CONCAT</span>('hello ','word',' !')</p>
      <p>返回：hello word !
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='LOWER'" class="interpretation">
      <p>函数描述：将字符串转换成小写</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">LOWER</span>('ABCD') 返回：abcd
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='UPPER'" class="interpretation">
      <p>函数描述：将字符串转换成大写</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">UPPER</span>('abcd') 返回ABCD
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DATE_STR'" class="interpretation">
      <p>函数描述：将日期转成需要的字符串</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DATE_STR</span>('2021-08-24','yyyy')</p>
      <p>返回结果 2021
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(4)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
      <#--end 字符串函数-->

      <#--begin 颜色函数-->
    <div v-if="text=='COLOR'" class="interpretation">
      <p>函数描述：设定单元格字体色、背景色</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">COLOR</span>('张三', '#ffffff', '#171516') 给张三设置字体颜色和背景颜色
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(5)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>

    <div v-if="text=='ROWCOLOR'" class="interpretation">
      <p>函数描述：设定行字体色、背景色</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ROWCOLOR</span>('张三', '#ffffff', '#171516')</p>
      <p>给张三设置字体颜色和背景颜色
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(5)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--end 颜色函数-->
      
    <#--begin 系统函数-->
    <div v-if="text=='assert'" class="interpretation">
      <p>=<span class="reg-keyword">assert</span>(predicate, [msg])：函数描述：断言函数，当 predicate 的结果为 false 的时候抛出 AssertFailed 异常， msg 错误信息可选。
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='sysdate'" class="interpretation">
      <p>返回当前日期对象
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='cmp'" class="interpretation">
      <p>=<span class="reg-keyword">cmp</span>(x, y)：比较 x 和 y 大小，返回整数，0 表示相等， 1 表达式 x > y，负数则 x < y
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='print'" class="interpretation">
      <p>=<span class="reg-keyword">print</span>([out],obj)：打印对象,如果指定 out 输出流，向 out 打印， 默认输出到标准输出
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='pst'" class="interpretation">
      <p>=<span class="reg-keyword">pst</span>([out], e)：打印异常堆栈，out 是可选的输出流，默认是标准错误输出
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='long'" class="interpretation">
      <p>=<span class="reg-keyword">long</span>(v)：将值转为 long 类型
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='double'" class="interpretation">
      <p>=<span class="reg-keyword">double</span>(v)：将值转为 double 类型
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='boolean'" class="interpretation">
      <p>=<span class="reg-keyword">boolean</span>(v)：将值的类型转为 boolean，除了 nil 和 false，其他都值都将转为布尔值 true
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='str'" class="interpretation">
      <p>=<span class="reg-keyword">str</span>(v)：将值转为 string 类型，如果是 nil（或者 java null），会转成字符串 'null'
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='bigint'" class="interpretation">
      <p>=<span class="reg-keyword">bigint</span>(x)：将值转为 bigint 类型
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='decimal'" class="interpretation">
      <p>=<span class="reg-keyword">decimal</span>(x)：将值转为 decimal 类型
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='identity'" class="interpretation">
      <p>=<span class="reg-keyword">identity</span>(v)：返回参数 v 自身
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='type'" class="interpretation">
      <p>=<span class="reg-keyword">type</span>(x)：返回参数 x 的类型，结果为字符串，如 string, long, double, bigint, decimal, function 等。Java  类则返回完整类名
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='is_a'" class="interpretation">
      <p>=<span class="reg-keyword">is_a</span>(x, class)：当 x 是类 class 的一个实例的时候，返回 true，例如 is_a("a", String)，class 是类名
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='is_def'" class="interpretation">
      <p>=<span class="reg-keyword">is_def</span>(x)：返回变量 x 是否已定义（包括定义为 nil），结果为布尔值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='undef'" class="interpretation">
      <p>=<span class="reg-keyword">undef</span>(x)：“遗忘”变量  x，如果变量 x 已经定义，将取消定义
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='range'" class="interpretation">
      <p>=<span class="reg-keyword">range</span>(start, end, [step])：创建一个范围，start 到 end 之间的整数范围，不包括 end， step 指定递增或者递减步幅
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='tuple'" class="interpretation">
      <p>=<span class="reg-keyword">tuple</span>(x1, x2, ...)：创建一个 Object 数组，元素即为传入的参数列表
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='eval'" class="interpretation">
      <p>=<span class="reg-keyword">eval</span>(script, [bindings], [cached])：对一段脚本文本 script 进行求值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='comparator'" class="interpretation">
      <p>=<span class="reg-keyword">comparator</span>(pred)：将一个谓词（返回布尔值）转化为 java.util.Comparator 对象，通常用于 sort 函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='constantly'" class="interpretation">
      <p>=<span class="reg-keyword">constantly</span>(x)：用于生成一个函数，它对任意（个数）参数的调用结果 x
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='math.abs'" class="interpretation">
      <p>=<span class="reg-keyword">math.abs</span>(d)：求 d 的绝对值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.round'" class="interpretation">
      <p>=<span class="reg-keyword">math.round</span>(d)：四舍五入
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='math.floor'" class="interpretation">
      <p>=<span class="reg-keyword">math.floor</span>(d)：向下取整
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='math.ceil'" class="interpretation">
      <p>=<span class="reg-keyword">math.ceil</span>(d)：向上取整
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='math.sqrt'" class="interpretation">
      <p>=<span class="reg-keyword">math.sqrt</span>(d)：求 d 的平方根
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.pow'" class="interpretation">
      <p>=<span class="reg-keyword">math.sqrt</span>(d1,d2)：求 d1 的 d2 次方
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.log'" class="interpretation">
      <p>=<span class="reg-keyword">math.log</span>(d)：求 d 的自然对数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='math.log10'" class="interpretation">
      <p>=<span class="reg-keyword">math.log10</span>(d)：求 d 以 10 为底的对数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.sin'" class="interpretation">
      <p>=<span class="reg-keyword">math.sin</span>(d)：正弦函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.cos'" class="interpretation">
      <p>=<span class="reg-keyword">math.cos</span>(d)：余弦函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.tan'" class="interpretation">
      <p>=<span class="reg-keyword">math.tan</span>(d)：正切函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='math.atan'" class="interpretation">
      <p>=<span class="reg-keyword">math.atan</span>(d)：反正切函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='math.acos'" class="interpretation">
      <p>=<span class="reg-keyword">math.acos</span>(d)：反余弦函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='math.asin'" class="interpretation">
      <p>=<span class="reg-keyword">math.asin</span>(d)：反正弦函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='date_to_string'" class="interpretation">
      <p>=<span class="reg-keyword">date_to_string</span>(date,format)：将 Date 对象转化化特定格式的字符
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string_to_date'" class="interpretation">
      <p>=<span class="reg-keyword">string_to_date</span>(source,format)：将特定格式的字符串转化为 Date 对 象
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.contains'" class="interpretation">
      <p>=<span class="reg-keyword">string.contains</span>(s1,s2)：判断 s1 是否包含 s2,返回 Boolean
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.length'" class="interpretation">
      <p>=<span class="reg-keyword">string.length</span>(s)：求字符串长度,返回 Long
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='string.startsWith'" class="interpretation">
      <p>=<span class="reg-keyword">string.startsWith</span>(s1,s2)：s1 是否以 s2 开始,返回 Boolean
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.endsWith'" class="interpretation">
      <p>=<span class="reg-keyword">string.endsWith</span>(s1,s2)：s1 是否以 s2 结尾,返回 Boolean
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.substring'" class="interpretation">
      <p>=<span class="reg-keyword">string.substring</span>(s,begin[,end])：截取字符串 s,从 begin 到 end,如果忽略 end 的话,将从 begin 到结尾
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='string.indexOf'" class="interpretation">
      <p>=<span class="reg-keyword">string.indexOf</span>(s1,s2)：求 s2 在 s1 中 的起始索引位置,如果不存在为-1
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.split'" class="interpretation">
      <p>=<span class="reg-keyword">string.split</span>(target,regex,[limit])：Java 里的 String.split 方法一致
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='string.join'" class="interpretation">
      <p>=<span class="reg-keyword">string.join</span>(seq,seperator)：将集合 seq 里的元素以 seperator 为间隔 连接起来形成字符串
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='string.replace_first'" class="interpretation">
      <p>=<span class="reg-keyword">string.replace_first</span>(s,regex,replacement)：String.replaceFirst 方法
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='string.replace_all'" class="interpretation">
      <p>=<span class="reg-keyword">string.replace_all</span>(s,regex,replacement)：String.replaceAll 方法
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='repeat'" class="interpretation">
      <p>=<span class="reg-keyword">repeat</span>(n, x)：返回一个 List，将元素 x 重复 n 次组合而成
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='repeatedly'" class="interpretation">
      <p>=<span class="reg-keyword">repeatedly</span>(n, f)：返回一个 List，将函数 f 重复调用 n 次的结果组合而成
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='seq.array'" class="interpretation">
      <p>=<span class="reg-keyword">seq.array</span>(clazz, e1, e2,e3, ...)：创建一个指定 clazz 类型的数组，并添加参数 e1,e2,e3 ...到这个数组并返回。 clazz 可以是类似 java.lang.String 的类型，也可以是原生类型，如 int/long/float 等
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.array_of'" class="interpretation">
      <p>=<span class="reg-keyword">seq.array_of</span>(clazz, size1, size2, ...sizes)：创建 clazz 类型的一维或多维数组，维度大小为 sizes 指定。clazz 同 seq.array 定义
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='seq.list'" class="interpretation">
      <p>=<span class="reg-keyword">seq.list</span>(p1, p2, p3, ...)：创建 clazz 类型的一维或多维数组，维度大小为 sizes 指定。clazz 同 seq.array 定义
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.set'" class="interpretation">
      <p>=<span class="reg-keyword">seq.set</span>(p1, p2, p3, ...)：创建一个 java.util.HashSet 实例，添加参数到这个集合并返回
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.map'" class="interpretation">
      <p>=<span class="reg-keyword">seq.map</span>(k1, v1, k2, v2, ...)：创建一个 java.util.HashMap 实例，参数要求偶数个，类似 k1,v1 这样成对作为 key-value 存入 map，返回集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.entry'" class="interpretation">
      <p>=<span class="reg-keyword">seq.entry</span>(key, value)：创建 Map.Entry 对象，用于 map, filter 等函数
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.keys'" class="interpretation">
      <p>=<span class="reg-keyword">seq.keys</span>(m)：返回 map 的 key 集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='seq.vals'" class="interpretation">
      <p>=<span class="reg-keyword">seq.vals</span>(m)：返回 map 的 value 集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='into'" class="interpretation">
      <p>=<span class="reg-keyword">into</span>(to_seq, from_seq)：用于 sequence 转换，将 from sequence 的元素使用 seq.add 函数逐一添加到了 to sequence 并返回最终的 to_seq
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='seq.contains_key'" class="interpretation">
      <p>=<span class="reg-keyword">seq.contains_key</span>(map, key)：当 map 中存在 key 的时候（可能为 null），返回 true。对于数组和链表，key 可以是 index，当 index 在有效范围[0..len-1]，返回 true，否则返回 false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='seq.add'" class="interpretation">
      <p>=<span class="reg-keyword">seq.add</span>(coll, element)：往集合 coll 添加元素，集合可以是 java.util.Collection，也可以是 java.util.Map
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.put'" class="interpretation">
      <p>=<span class="reg-keyword">seq.put</span>(coll, key, value)：用于设置 seq 在 key 位置的值为 value，seq 可以是 map ，数组或者 List。 map 就是键值对， 数组或者 List 的时候， key 为索引位置整数，value 即为想要放入该索引位置的值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='seq.remove'" class="interpretation">
      <p>=<span class="reg-keyword">seq.remove</span>(coll, element)：从集合或者 hash map 中删除元素或者 key
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='seq.get'" class="interpretation">
      <p>=<span class="reg-keyword">seq.get</span>(coll, element)：从 list、数组或者 hash-map 获取对应的元素值，对于 list 和数组， element 为元素的索引位置（从 0 开始），对于 hash map 来说， element 为 key
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='map'" class="interpretation">
      <p>=<span class="reg-keyword">map</span>(seq,fun)：将函数 fun 作用到集合 seq 每个元素上, 返回新元素组成的集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='filter'" class="interpretation">
      <p>=<span class="reg-keyword">filter</span>(seq,predicate)：	将谓词 predicate 作用在集合的每个元素 上,返回谓词为 true 的元素组成的集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='is_empty'" class="interpretation">
      <p>=<span class="reg-keyword">is_empty</span>(seq)：当集合为空或者 nil，返回 true
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='distinct'" class="interpretation">
      <p>=<span class="reg-keyword">distinct</span>(seq)：返回 seq 去重后的结果集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='is_distinct'" class="interpretation">
      <p>=<span class="reg-keyword">is_distinct</span>(seq)：当 seq 没有重复元素的时候，返回 true，否则返回 false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='include'" class="interpretation">
      <p>=<span class="reg-keyword">include</span>(seq,element)：判断 element 是否在集合 seq 中,返回 boolean 值，对于 java.uitl.Set 是 O(1) 时间复杂度，其他为 O(n)
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='sort'" class="interpretation">
      <p>=<span class="reg-keyword">sort</span>(seq, [comparator])：排序集合,仅对数组和 List 有效,返回排序后的新集合，comparator 是一个 java.util.Comparator 实例，可选排序方式
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='reverse'" class="interpretation">
      <p>=<span class="reg-keyword">reverse</span>(seq)：将集合元素逆序，返回新的集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='reduce'" class="interpretation">
      <p>=<span class="reg-keyword">reduce</span>(seq,fun,init)：fun 接收两个参数,第一个是集合元素, 第二个是累积的函数,本函数用于将 fun 作用在结果值（初始值为 init 指定)和集合的每个元素上面，返回新的结果值；函数返回最终的结果值
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='take_while'" class="interpretation">
      <p>=<span class="reg-keyword">take_while</span>(seq, pred)：遍历集合 seq，对每个元素调用 pred(x)，返回 true则加入结果集合，最终返回收集的结果集合。也就是说从集合 seq 收集 pred 调用为 true 的元素
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>    
    <div v-if="text=='drop_while'" class="interpretation">
      <p>=<span class="reg-keyword">drop_while</span>(seq, pred)：与 take_while 相反，丢弃任何 pred(x) 为 true 的元素并返回最终的结果集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='group_by'" class="interpretation">
      <p>=<span class="reg-keyword">group_by</span>(seq, keyfn)：对集合 seq 的元素按照 keyfn(x) 的调用结果做分类，返回最终映射 map
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='zipmap'" class="interpretation">
      <p>=<span class="reg-keyword">zipmap</span>(keys, values)：返回一个 HashMap，其中按照 keys 和 values 两个集合的顺序映射键值对
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.every'" class="interpretation">
      <p>=<span class="reg-keyword">seq.every</span>(seq, fun)：fun 接收集合的每个元素作为唯一参数，返回 true 或 false。当集合里的每个元素调用 fun 后都返回 true 的时候，整个调用结果为 true，否则为 false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.not_any'" class="interpretation">
      <p>=<span class="reg-keyword">seq.not_any</span>(seq, fun)：fun 接收集合的每个元素作为唯一参数，返回 true 或 false。当集合里的每个元素调用 fun 后都返回 false 的时候，整个调用结果为 true，否则为 false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='seq.some'" class="interpretation">
      <p>=<span class="reg-keyword">seq.some</span>(seq, fun)：fun 接收集合的每个元素作为唯一参数，返回 true 或 false。当集合里的只要有一个元素调用 fun 后返回 true 的时候，整个调用结果立即为该元素，否则为 nil
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>  
    <div v-if="text=='seq.eq'" class="interpretation">
      <p>=<span class="reg-keyword">seq.eq</span>(value)：返回一个谓词,用来判断传入的参数是否跟 value 相等,用于 filter 函数,如filter(seq,seq.eq(3)) 过滤返回等于3 的元素组成的集合
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.neq'" class="interpretation">
      <p>=<span class="reg-keyword">seq.neq</span>(value)：与 seq.eq 类似,返回判断不等于的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.gt'" class="interpretation">
      <p>=<span class="reg-keyword">seq.gt</span>(value)：	返回判断大于 value 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.ge'" class="interpretation">
      <p>=<span class="reg-keyword">seq.ge</span>(value)：返回判断大于等于 value 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='seq.lt'" class="interpretation">
      <p>=<span class="reg-keyword">seq.lt</span>(value)：返回判断小于 value 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div> 
    <div v-if="text=='seq.le'" class="interpretation">
      <p>=<span class="reg-keyword">seq.le</span>(value)：返回判断小于等于 value 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.nil'" class="interpretation">
      <p>=<span class="reg-keyword">seq.nil</span>()：返回判断是否为 nil 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.exists'" class="interpretation">
      <p>=<span class="reg-keyword">seq.exists</span>()：返回判断不为 nil 的谓词
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.and'" class="interpretation">
      <p>=<span class="reg-keyword">seq.and</span>(p1, p2, p3, ...)：组合多个谓词函数，返回一个新的谓词函数，当今仅当 p1、p2、p3 ...等所有函数都返回 true 的时候，新函数返回 true
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>   
    <div v-if="text=='seq.or'" class="interpretation">
      <p>=<span class="reg-keyword">seq.or</span>(p1, p2, p3, ...)：组合多个谓词函数，返回一个新的谓词函数，当 p1, p2, p3... 其中一个返回 true 的时候，新函数立即返回 true，否则返回 false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.min'" class="interpretation">
      <p>=<span class="reg-keyword">seq.min</span>(coll)：返回集合中的最小元素，要求集合元素可比较（实现 Comprable 接口），比较规则遵循 aviator 规则
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='seq.max'" class="interpretation">
      <p>=<span class="reg-keyword">seq.max</span>(coll)：返回集合中的最大元素，要求集合元素可比较（实现 Comprable 接口），比较规则遵循 aviator 规则
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(6)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--end 系统函数-->
    
    <#--begin 判断函数-->
    <div v-if="text=='seq.min'" class="interpretation">
      <p>=<span class="reg-keyword">seq.min</span>(coll)：返回集合中的最小元素，要求集合元素可比较（实现 Comprable 接口），比较规则遵循 aviator 规则
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ISDATE'" class="interpretation">
      <p>定字符串是否具有转换成时间的合法格式</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ISDATE</span>("2006-10-10") 返回：true</p>
      <p>例2：=<span class="reg-keyword">ISDATE</span>("2006-10-10 10:20:30") 返回：true</p>
      <p>例3：=<span class="reg-keyword">ISDATE</span>("20061010") 返回：false
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ISTIME'" class="interpretation">
      <p>判定字符串是否具有转换成时间的合法格式</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ISTIME</span>("2006-10-10") 返回 false</p>
      <p>例2：=<span class="reg-keyword">ISTIME</span>("10:20:30") 返回 true
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='ISNUMBER'" class="interpretation">
      <p>判定字符串是否具有转换成数值的合法格式</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">ISNUMBER</span>("abc") 返回：false</p>
      <p>例2：=<span class="reg-keyword">ISNUMBER</span>("1234") 返回：true
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='INTVAL'" class="interpretation">
      <p>判定当前字符串是否为空</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">INTVAL</span>("") 返回：0</p>
      <p>例2：=<span class="reg-keyword">INTVAL</span>("1234") 返回：1234
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='STRVAL'" class="interpretation">
      <p>判定当前字符串是否为空</p>
      <p>示例：</p>
      <p>例1：=<span class="reg-keyword">STRVAL</span>("") 返回：nil</p>
      <p>例2：=<span class="reg-keyword">STRVAL</span>("1234") 返回：1234
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(7)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--end 判断函数-->
    
    <#--#begin 统计函数-->
    <div v-if="text=='DBMAX'" class="interpretation">
      <p>函数描述： 对可扩展单元格集合所有数据进行求最大值</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DBMAX</span>(db.salary)，对编码为db的数据集中的字段salary进行最大值计算
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(8)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DBSUM'" class="interpretation">
      <p>函数描述： 对可扩展单元格集合所有数据进行求和</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DBSUM</span>(a.name）,a.name 这个单元格所有数据求和
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(8)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DBMIN'" class="interpretation">
      <p>函数描述： 对可扩展单元格集合所有数据进行求最小值</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DBMIN</span>(db.salary)，对编码为db的数据集中的字段salary进行最小值计算
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(8)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <div v-if="text=='DBAVERAGE'" class="interpretation">
      <p>函数描述： 对可扩展单元格集合所有数据进行求平均值</p>
      <p>示例：</p>
      <p>=<span class="reg-keyword">DBAVERAGE</span>(db.salary)，对编码为db的数据集中的字段salary进行平均值计算
        <Tooltip  content="文档" placement="left" class="jimu-tooltip">
          <span class="jimu-table-tip jimu-icon" @click="questionMarkClick(8)"><Icon size="14" type="ios-help-circle-outline"/></span>
        </Tooltip>
      </p>
    </div>
    <#--#end 统计函数-->
  </div>
</script>
<script>
  Vue.component('j-function-interpretation', {
    template: '#function-interpretation',
    props: {
      text: {
        type: String,
        required: true,
        default:""
      },
    },
    data(){
      return {
        url:["https://help.jeecg.com/jimureport/function/cell.html",
             "https://help.jeecg.com/jimureport/function/condition.html",
             "https://help.jeecg.com/jimureport/function/date.html",
             "https://help.jeecg.com/jimureport/function/math.html",
             "https://help.jeecg.com/jimureport/function/characterString.html",
             "https://help.jeecg.com/jimureport/function/colour.html",
             "https://help.jeecg.com/jimureport/function/library.html",
             "https://help.jeecg.com/jimureport/function/determine.html",
             "https://help.jeecg.com/jimureport/function/tongji.html"]
      }
    },
    methods: {
      questionMarkClick(val){
       window.open(this.url[val],"_blank") 
      }
    }
  })
</script>