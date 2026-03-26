<script setup lang="ts">
import {computed, onMounted, reactive, ref} from "vue";
import dayjs from "dayjs";
import {userListNoPageByTenantId} from "@/api/system/user.js";
import {ElMessage} from "element-plus";
import {addProductMain} from "@/api/productionManagement/workOrder.js";

defineOptions({
  name: "VoltageSortingForm"
});

const props = defineProps({
  isShow: {
    type: Boolean,
    required: true
  },
  isEdit: {
    type: Boolean,
    default: false
  },
  row: {
    type: Object,
    default: () => ({}),
  }
});

const emits = defineEmits(["update:isShow", "refreshData"]);

const visible = computed({
  get: () => props.isShow,
  set: (value: boolean) => emits("update:isShow", value),
});

const formData = reactive({
  productProcessRouteItemId: undefined,
  workOrderId: undefined,
  planQuantity: undefined,
  reportWork: undefined,
  productMainId: undefined,
  quantity: undefined, // 产出数量
  userId: undefined, // 作业员
  userName: undefined, // 作业员
  scrapQty: undefined, // 不良数量
  otherData: {
    engineException: undefined,// 有无工程异常
    specificIssue: undefined,// 具体不良
    dryingTemperature: '', // 烘干温度
    scrapingDate: dayjs().format('YYYY-MM-DD HH:mm:ss'), // 刮量日期
    machineNumber: undefined, // 机台号
    receiveQuantity: undefined, // 接收数量
    voltageSpecs: [], // 电压规格,
    voltage: [], // 电压
    quantity: [], // 数量
    comprehensiveHit: undefined, // 综合命中本
    userId: undefined, // 作业员
    userName: undefined, // 作业员
    exceptionDealResult: undefined, // 异常处理结果
  }
})

const userOptions = ref([]);
const getUserList = () => {
  userListNoPageByTenantId()
      .then(res => {
        if (res.code === 200) {
          userOptions.value = res.data || [];
        }
      })
      .catch(err => {
        console.error("获取用户列表失败", err);
      });
};
// 用户选择变化时更新 userName
const handleUserChange = (value) => {
  if (value) {
    formData.otherData.userName = userOptions.value.find(user => user.userId === value).userName;
  }
};
const handleReport = () => {
  if (!formData.userId) {
    ElMessage.error('请选择作业员')
    return;
  }
  if (!formData.quantity || formData.quantity <= 0) {
    ElMessage.error('请输入产出数量')
    return;
  }

  const otherData = JSON.stringify(formData.otherData);
  const submitData = {
    ...formData,
    otherData: otherData
  };

  addProductMain(submitData).then(res => {
    if (res.code === 200) {
      ElMessage({
        message: '报工成功',
        type: 'success',
      })
      emits("refreshData")
      visible.value = false;
    } else {
      ElMessage.error('报工失败')
    }
  });
};

const initData = () => {
  if (!props.isEdit) {
    formData.otherData = JSON.parse(props.row.otherData || '{}');
    formData.quantity = props.row.quantity;
    formData.scrapQty = props.row.scrapQty;
  } else {
    const row = props.row;
    formData.planQuantity = row.planQuantity
    formData.productProcessRouteItemId = row.productProcessRouteItemId
    formData.workOrderId = row.id
    formData.reportWork = row.reportWork
    formData.productMainId = row.productMainId
  }
}

const displayValue = (value: any) => {
  return value === undefined || value === null || value === "" ? "-" : value;
};

onMounted(() => {
  getUserList();
  initData()
})
</script>

<template>
  <el-dialog v-model="visible"
             :title="isEdit? '电压分选报工' : '详情'"
             width="90%">
    <el-form :model="formData">
      <table class="report-table">
        <tbody>
        <tr>
          <td class="tip" colspan="12">电压分选情况</td>
          <td class="label" colspan="2">刮量日期</td>
          <td colspan="2">
            <el-date-picker
                v-if="props.isEdit"
                v-model="formData.otherData.scrapingDate"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择"
                style="width: 100%"
            />
            <span v-else class="view-value">{{ displayValue(formData.otherData.scrapingDate) }}</span>
          </td>
          <td class="label" colspan="2">机台号</td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.machineNumber" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.machineNumber) }}</span>
          </td>
          <td class="label" colspan="3">作业员</td>
        </tr>
        <tr>
          <td class="label" colspan="2">档位</td>
          <td class="label" colspan="2">一档</td>
          <td class="label" colspan="2">二档</td>
          <td class="label" colspan="2">三档</td>
          <td class="label" colspan="2">四档</td>
          <td class="label" colspan="2">五档</td>
          <td class="label" colspan="2">接收数量</td>
          <td colspan="6">
            <el-input-number v-if="props.isEdit" v-model="formData.otherData.receiveQuantity" controls-position="right" style="width: 100%;" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.receiveQuantity) }}</span>
          </td>
          <td rowspan="6" colspan="3">
            <el-select v-model="formData.userId"
                       v-if="props.isEdit"
                       style="width: 100%"
                       placeholder="请选择作业员"
                       clearable
                       filterable
                       @change="handleUserChange">
              <el-option v-for="user in userOptions"
                         :key="user.userId"
                         :label="user.userName"
                         :value="user.userId"/>
            </el-select>
            <span v-else class="view-value">{{ displayValue(formData.otherData.userName || formData.otherData.userId) }}</span>
          </td>
        </tr>
        <tr>
          <td class="label" colspan="2">电压规格</td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltageSpecs[0]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltageSpecs[0]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltageSpecs[1]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltageSpecs[1]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltageSpecs[2]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltageSpecs[2]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltageSpecs[3]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltageSpecs[3]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltageSpecs[4]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltageSpecs[4]) }}</span>
          </td>
          <td class="label" colspan="2">产出数量</td>
          <td colspan="6">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.quantity" style="width: 100%;" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.quantity) }}</span>
          </td>
        </tr>
        <tr>
          <td class="label" colspan="2">电压</td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltage[0]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltage[0]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltage[1]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltage[1]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltage[2]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltage[2]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltage[3]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltage[3]) }}</span>
          </td>
          <td colspan="2">
            <el-input v-if="props.isEdit" v-model="formData.otherData.voltage[4]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.voltage[4]) }}</span>
          </td>
          <td class="label" colspan="2">不良数量</td>
          <td colspan="6">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.scrapQty" style="width: 100%;" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.scrapQty) }}</span>
          </td>
        </tr>
        <tr>
          <td class="label" colspan="2">数量</td>
          <td colspan="2">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.otherData.quantity[0]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.quantity[0]) }}</span>
          </td>
          <td colspan="2">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.otherData.quantity[1]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.quantity[1]) }}</span>
          </td>
          <td colspan="2">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.otherData.quantity[2]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.quantity[2]) }}</span>
          </td>
          <td colspan="2">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.otherData.quantity[3]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.quantity[3]) }}</span>
          </td>
          <td colspan="2">
            <el-input-number v-if="props.isEdit" controls-position="right" v-model="formData.otherData.quantity[4]" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.quantity[4]) }}</span>
          </td>
          <td class="label" colspan="2">综合命中本</td>
          <td colspan="6">
            <el-input v-if="props.isEdit" v-model="formData.otherData.comprehensiveHit" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.comprehensiveHit) }}</span>
          </td>
        </tr>
        <tr>
          <td class="label" colspan="2">有无工程异常</td>
          <td colspan="10">
            <div v-if="props.isEdit" style="display: flex; align-items: center; width: 100%;">
              <el-radio-group v-model="formData.otherData.engineException" style="display: flex; margin-right: 20px;">
                <el-radio value="无">无</el-radio>
                <el-radio value="有">有</el-radio>
              </el-radio-group>
              <div v-if="formData.otherData.engineException === '有'" style="display: flex; align-items: center; flex: 1;">
                <div style="width: 100px;">具体不良：</div>
                <el-input v-model="formData.otherData.specificIssue" placeholder="请输入" style="width: 100%;"/>
              </div>
            </div>
            <span v-else class="view-value">{{ displayValue(formData.otherData.specificIssue) }}</span>
          </td>
          <td class="label" colspan="2">异常处理结果</td>
          <td colspan="6">
            <el-input v-if="props.isEdit" v-model="formData.otherData.exceptionDealResult" placeholder="请输入"/>
            <span v-else class="view-value">{{ displayValue(formData.otherData.exceptionDealResult) }}</span>
          </td>
        </tr>
        </tbody>
      </table>
    </el-form>
    <template #footer>
        <span class="dialog-footer">
          <el-button v-if="props.isEdit" type="primary"
                     @click="handleReport">确定</el-button>
          <el-button @click="visible = false">{{ props.isEdit ? "取消" : "关闭" }}</el-button>
        </span>
    </template>
  </el-dialog>
</template>

<style scoped>
.report-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 13px;
}

.report-table td {
  border: 1px solid #dcdfe6;
  padding: 6px;
  vertical-align: middle;
}

.report-table .label {
  width: 90px;
  background: #f5f7fa;
  text-align: center;
  font-weight: 500;
}

.report-table .tip {
  text-align: center;
  font-weight: 500;
  line-height: 1.4;
  background: #fafafa;
}

.view-value {
  display: inline-block;
  min-height: 32px;
  line-height: 32px;
}
</style>