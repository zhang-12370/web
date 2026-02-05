<template>
  <div class="app-container">
    <!-- 查询条件 -->
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="90px"
    >
      <el-form-item label="产品型号" prop="productModel">
        <el-input
          v-model="queryParams.productModel"
          placeholder="请输入产品型号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
          v-model="queryParams.customerName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="反馈时间" prop="feedbackRange">
        <el-date-picker
          v-model="queryParams.feedbackRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
          format="YYYY-MM-DD"
          clearable
        />
      </el-form-item>
      <el-form-item label="处理状态" prop="status">
        <el-select
          v-model="queryParams.status"
          placeholder="请选择处理状态"
          clearable
        >
          <el-option
            v-for="item in statusOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">
          搜索
        </el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作区 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="3">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
        >
          新增售后质量记录
        </el-button>
      </el-col>
      <el-col :span="3">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
        >
          修改
        </el-button>
      </el-col>
      <el-col :span="3">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
        >
          删除
        </el-button>
      </el-col>
      <el-col :span="3">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
        >
          导出
        </el-button>
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      />
    </el-row>

    <!-- 数据表 -->
    <el-table
      v-loading="loading"
      :data="afterSalesList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="序号" type="index" width="55" align="center" />
      <el-table-column label="销售合同号" prop="contractNo" width="160" />
      <el-table-column label="产品编号" prop="productCode" width="140" />
      <el-table-column label="产品型号" prop="productModel" width="140" />
      <el-table-column label="客户名称" prop="customerName" width="160" />
      <el-table-column label="联系方式" prop="contact" width="140" />
      <el-table-column label="反馈时间" prop="feedbackTime" width="160">
        <template #default="scope">
          <span>{{ scope.row.feedbackTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="问题描述" prop="problemDesc" show-overflow-tooltip />
      <el-table-column label="维修情况" prop="repairInfo" show-overflow-tooltip />
      <el-table-column label="处理结果" prop="result" show-overflow-tooltip />
      <el-table-column label="处理状态" prop="status" width="120" align="center">
        <template #default="scope">
          <dict-tag
            :options="statusOptions"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="160" fixed="right">
        <template #default="scope">
          <el-button size="small" type="text" icon="Edit" @click="handleUpdate(scope.row)">
            修改
          </el-button>
          <el-button size="small" type="text" icon="Delete" @click="handleDelete(scope.row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 新增/修改弹窗 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="900px"
      append-to-body
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="110px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="销售合同号" prop="contractNo">
              <el-input
                v-model="form.contractNo"
                placeholder="请选择关联销售合同号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品编号" prop="productCode">
              <el-input
                v-model="form.productCode"
                placeholder="请选择关联产品编号"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="产品型号" prop="productModel">
              <el-input
                v-model="form.productModel"
                placeholder="请输入产品型号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户名称" prop="customerName">
              <el-input
                v-model="form.customerName"
                placeholder="请输入客户名称"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="联系方式" prop="contact">
              <el-input
                v-model="form.contact"
                placeholder="请输入客户联系方式"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="反馈时间" prop="feedbackTime">
              <el-date-picker
                v-model="form.feedbackTime"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                format="YYYY-MM-DD HH:mm"
                placeholder="请选择反馈时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="客户反馈问题" prop="problemDesc">
              <el-input
                v-model="form.problemDesc"
                type="textarea"
                :rows="3"
                placeholder="请详细记录客户反馈问题、现象描述等信息"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="维修情况" prop="repairInfo">
              <el-input
                v-model="form.repairInfo"
                type="textarea"
                :rows="2"
                placeholder="记录维修过程、使用备件、返修次数等"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="处理结果" prop="result">
              <el-input
                v-model="form.result"
                type="textarea"
                :rows="2"
                placeholder="记录最终处理结果，如更换、退货、升级等"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="处理状态" prop="status">
              <el-select
                v-model="form.status"
                placeholder="请选择处理状态"
              >
                <el-option
                  v-for="item in statusOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="form.remark"
                type="textarea"
                :rows="2"
                placeholder="可记录后续跟踪意见、复盘结论等"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="AfterSalesTraceability">
import { ref, reactive, onMounted } from "vue";
import { ElMessageBox } from "element-plus";

const { proxy } = getCurrentInstance();

// 状态字典
const statusOptions = ref([
  { label: "待处理", value: "0" },
  { label: "处理中", value: "1" },
  { label: "已完成", value: "2" },
  { label: "已关闭", value: "3" },
]);

// 模拟售后质量数据
const afterSalesList = ref([
  {
    id: 1,
    contractNo: "SC-2024-001",
    productCode: "P-10001",
    productModel: "XG-500A",
    customerName: "华南电子科技有限公司",
    contact: "张工 / 13800000001",
    feedbackTime: "2024-12-01 10:23:00",
    problemDesc: "使用三个月后出现间歇性掉电，影响产线稳定运行。",
    repairInfo: "安排工程师上门检修，更换电源模块并加固接线端子。",
    result: "更换电源总成，恢复正常使用，建议客户增加UPS保护。",
    status: "2",
    remark: "列入重点跟踪客户，后续观察一个季度。",
  },
  {
    id: 2,
    contractNo: "SC-2024-015",
    productCode: "P-10045",
    productModel: "XG-500B",
    customerName: "华东精密制造有限公司",
    contact: "李工 / 13800000002",
    feedbackTime: "2024-12-05 15:40:00",
    problemDesc: "部分批次出现外壳刮花，客户投诉外观质量不达标。",
    repairInfo: "与生产现场核查，确认来料搬运及包装环节存在磕碰风险。",
    result: "对问题批次重新返工，补发良品，并优化包装防护方案。",
    status: "1",
    remark: "需跟踪后续批次投诉率变化。",
  },
  {
    id: 3,
    contractNo: "SC-2024-032",
    productCode: "P-10110",
    productModel: "XG-600C",
    customerName: "西南新能源科技股份",
    contact: "王工 / 13800000003",
    feedbackTime: "2024-11-28 09:15:00",
    problemDesc: "现场调试时发现接口不兼容，需要适配客户旧版系统。",
    repairInfo: "远程技术支持+现场工程师联合排查，提供过渡适配方案。",
    result: "通过更换接插件并升级固件版本解决。",
    status: "0",
    remark: "建议下次合同前置沟通接口规格。",
  },
]);

const open = ref(false);
const loading = ref(false);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(3);
const title = ref("新增售后质量记录");

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    productModel: null,
    customerName: null,
    feedbackRange: [],
    status: null,
  },
  rules: {
    contractNo: [
      { required: true, message: "销售合同号不能为空", trigger: "blur" },
    ],
    productCode: [
      { required: true, message: "产品编号不能为空", trigger: "blur" },
    ],
    productModel: [
      { required: true, message: "产品型号不能为空", trigger: "blur" },
    ],
    customerName: [
      { required: true, message: "客户名称不能为空", trigger: "blur" },
    ],
    contact: [
      { required: true, message: "联系方式不能为空", trigger: "blur" },
    ],
    feedbackTime: [
      { required: true, message: "反馈时间不能为空", trigger: "change" },
    ],
    problemDesc: [
      { required: true, message: "客户反馈问题不能为空", trigger: "blur" },
    ],
    status: [
      { required: true, message: "处理状态不能为空", trigger: "change" },
    ],
  },
});

const { queryParams, form, rules } = toRefs(data);

// 查询列表（仅前端筛选，不调接口）
function getList() {
  loading.value = true;
  const list = afterSalesList.value.filter((item) => {
    if (
      queryParams.value.productModel &&
      !item.productModel
        ?.toLowerCase()
        .includes(queryParams.value.productModel.toLowerCase())
    ) {
      return false;
    }
    if (
      queryParams.value.customerName &&
      !item.customerName
        ?.toLowerCase()
        .includes(queryParams.value.customerName.toLowerCase())
    ) {
      return false;
    }
    if (queryParams.value.status && item.status !== queryParams.value.status) {
      return false;
    }
    if (
      Array.isArray(queryParams.value.feedbackRange) &&
      queryParams.value.feedbackRange.length === 2
    ) {
      const [start, end] = queryParams.value.feedbackRange;
      const dateStr = item.feedbackTime?.slice(0, 10);
      if (dateStr < start || dateStr > end) {
        return false;
      }
    }
    return true;
  });
  total.value = list.length;
  // 此处未做分页，仅模拟全量展示
  afterSalesList.value = list;
  loading.value = false;
}

// 取消
function cancel() {
  open.value = false;
  reset();
}

// 表单重置
function reset() {
  form.value = {
    id: null,
    contractNo: null,
    productCode: null,
    productModel: null,
    customerName: null,
    contact: null,
    feedbackTime: null,
    problemDesc: null,
    repairInfo: null,
    result: null,
    status: "0",
    remark: null,
  };
  proxy.resetForm("formRef");
}

// 搜索
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}

// 重置
function resetQuery() {
  proxy.resetForm("queryForm");
  queryParams.value.feedbackRange = [];
  handleQuery();
}

// 多选
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.id);
  single.value = selection.length !== 1;
  multiple.value = !selection.length;
}

// 新增
function handleAdd() {
  reset();
  open.value = true;
  title.value = "新增售后质量记录";
}

// 修改
function handleUpdate(row) {
  reset();
  const current = row || afterSalesList.value.find((item) => item.id === ids.value[0]);
  if (current) {
    form.value = { ...current };
    open.value = true;
    title.value = "修改售后质量记录";
  }
}

// 提交
function submitForm() {
  proxy.$refs["formRef"].validate((valid) => {
    if (valid) {
      if (form.value.id != null) {
        // 修改：替换本地模拟数据
        const index = afterSalesList.value.findIndex(
          (item) => item.id === form.value.id
        );
        if (index !== -1) {
          afterSalesList.value.splice(index, 1, { ...form.value });
        }
        proxy.$modal.msgSuccess("修改成功");
      } else {
        // 新增：插入本地模拟数据
        const newId =
          afterSalesList.value.length > 0
            ? Math.max(...afterSalesList.value.map((i) => i.id)) + 1
            : 1;
        afterSalesList.value.push({ ...form.value, id: newId });
        proxy.$modal.msgSuccess("新增成功");
      }
      open.value = false;
      getList();
    }
  });
}

// 删除
function handleDelete(row) {
  const deleteIds = row?.id ? [row.id] : ids.value;
  if (!deleteIds || deleteIds.length === 0) {
    proxy.$modal.msgWarning("请先选择要删除的记录");
    return;
  }
  ElMessageBox.confirm(
    '是否确认删除选中的售后质量记录？',
    "警告",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    }
  )
    .then(() => {
      // 前端删除本地模拟数据
      afterSalesList.value = afterSalesList.value.filter(
        (item) => !deleteIds.includes(item.id)
      );
      proxy.$modal.msgSuccess("删除成功");
      getList();
    })
    .catch(() => {});
}

// 导出
function handleExport() {
  proxy.$modal.msgSuccess("导出功能为演示功能，当前未对接实际导出接口");
}

onMounted(() => {
  getList();
});
</script>

<style scoped>
.mb8 {
  margin-bottom: 8px;
}
.dialog-footer {
  text-align: right;
}
</style>

