<template>
  <div class="app-container">
    <div class="search_form">
      <div>
        <span class="search_title">应急预案名称：</span>
        <el-input v-model="searchForm.planName"
                  style="width: 240px"
                  placeholder="请输入应急预案名称搜索"
                  @change="handleQuery"
                  clearable
                  :prefix-icon="Search" />
        <span class="search_title ml10">应急预案类型：</span>
        <el-select v-model="searchForm.planType"
                   clearable
                   @change="handleQuery"
                   style="width: 240px">
          <el-option v-for="item in emergencyPlanTypeOptions"
                     :key="item.value"
                     :label="item.label"
                     :value="item.value" />
        </el-select>
        <el-button type="primary"
                   @click="handleQuery"
                   style="margin-left: 10px">
          搜索
        </el-button>
      </div>
      <div>
        <el-button type="primary"
                   @click="openForm('add')">新增应急预案</el-button>
        <el-button type="danger"
                   plain
                   @click="handleDelete">删除</el-button>
      </div>
    </div>
    <div class="table_list">
      <PIMTable rowKey="id"
                :column="tableColumn"
                :tableData="tableData"
                :page="page"
                :isSelection="true"
                @selection-change="handleSelectionChange"
                :tableLoading="tableLoading"
                @pagination="pagination"
                :total="page.total"></PIMTable>
    </div>
    <!-- 新增/编辑应急预案弹窗 -->
    <el-dialog v-model="dialogVisible"
               :title="dialogTitle"
               width="800px"
               :close-on-click-modal="false">
      <el-form ref="formRef"
               :model="form"
               :rules="rules"
               label-position="top"
               label-width="150px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="应急预案编码："
                          prop="planCode">
              <el-input v-model="form.planCode"
                        placeholder="请输入应急预案编码" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="应急预案名称："
                          prop="planName">
              <el-input v-model="form.planName"
                        placeholder="请输入应急预案名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="发布生效时间："
                          prop="publishTime">
              <el-date-picker style="width: 100%"
                              v-model="form.publishTime"
                              value-format="YYYY-MM-DD"
                              format="YYYY-MM-DD"
                              type="date"
                              placeholder="请选择"
                              clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="核心责任人："
                          prop="coreResponsorUserId">
              <el-select v-model="form.coreResponsorUserId"
                         placeholder="请选择"
                         @change="handleChange"
                         clearable>
                <el-option v-for="item in userList"
                           :key="item.userId"
                           :label="item.nickName"
                           :value="item.userId" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="预案类型："
                          prop="planType">
              <el-select v-model="form.planType"
                         placeholder="请选择预案类型"
                         style="width: 100%">
                <el-option v-for="item in emergencyPlanTypeOptions"
                           :key="item.value"
                           :label="item.label"
                           :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注："
                          prop="remark">
              <el-input v-model="form.remark"
                        placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="适用范围："
                      prop="applyScope">
          <el-checkbox-group v-model="form.applyScope">
            <el-checkbox label="all">全体员工</el-checkbox>
            <el-checkbox label="manager">管理层</el-checkbox>
            <el-checkbox label="hr">人事部门</el-checkbox>
            <el-checkbox label="finance">财务部门</el-checkbox>
            <el-checkbox label="tech">技术部门</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="应急处置步骤："
                      prop="execSteps">
          <div class="exec-steps-container"
               style="width:100%">
            <div v-for="(step, index) in execStepsList"
                 :key="index"
                 class="exec-step-item">
              <div class="step-header">
                <div>
                  <el-input v-model="step.step"
                            placeholder="步骤"
                            style="width: 200px; margin-right: 10px" />
                  <el-button type="danger"
                             size="small"
                             @click="removeExecStep(index)"
                             style="margin-left: 10px">删除</el-button>
                </div>
                <div style="margin-top: 5px;width: 100%;">
                  <el-input v-model="step.description"
                            placeholder="措施"
                            type="textarea"
                            :rows="2"
                            style="flex: 1" />
                </div>
              </div>
            </div>
            <el-button type="primary"
                       size="small"
                       @click="addExecStep"
                       style="margin-top: 10px">添加步骤</el-button>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary"
                     @click="submitForm">确定</el-button>
          <el-button @click="dialogVisible = false">取消</el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 查看应急预案详情弹窗 -->
    <el-dialog v-model="viewDialogVisible"
               title="应急预案详情"
               width="900px"
               :close-on-click-modal="false">
      <div class="knowledge-detail">
        <el-descriptions :column="2"
                         border>
          <el-descriptions-item label="应急预案名称"
                                :span="2">
            <span class="detail-title">{{ currentKnowledge.planName }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="应急预案编码">
            <span>{{ currentKnowledge.planCode }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="发布生效时间">
            {{ currentKnowledge.publishTime }}
          </el-descriptions-item>
          <el-descriptions-item label="核心责任人">
            {{ currentKnowledge.coreResponsorUserName }}
          </el-descriptions-item>
          <el-descriptions-item label="预案类型">
            <el-tag type="warning"> {{ emergencyPlanTypeLabel(currentKnowledge.planType) }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="备注">
            {{ currentKnowledge.remark }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="detail-section">
          <h4>适用范围</h4>
          <div class="key-points">
            <el-tag v-for="(point, index) in currentKnowledge.applyScope.split(',')"
                    :key="index"
                    type="primary"
                    style="margin-right: 8px; margin-bottom: 8px;">
              {{ getApplyScopeLabel(point.trim()) }}
            </el-tag>
          </div>
        </div>
        <div class="detail-section">
          <h4>应急处置步骤</h4>
          <div class="detail-content">
            <div v-if="currentKnowledge.execSteps">
              <div v-for="(step, index) in JSON.parse(currentKnowledge.execSteps)"
                   :key="index"
                   class="exec-step-view">
                <!-- <span class="step-number">{{ index + 1 }}.</span> -->
                <span class="step-title">{{ step.step }}：</span>
                <span>{{ step.description }}</span>
              </div>
            </div>
            <div v-else
                 class="no-data">无应急处置步骤</div>
          </div>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="viewDialogVisible = false">关闭</el-button>
          <!-- <el-button type="success" @click="markAsFavorite">收藏@</el-button> -->
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
  import { Search } from "@element-plus/icons-vue";
  import {
    onMounted,
    ref,
    reactive,
    toRefs,
    getCurrentInstance,
    computed,
  } from "vue";
  import { ElMessage, ElMessageBox } from "element-plus";
  import PIMTable from "@/components/PIMTable/PIMTable.vue";
  import { userListNoPage } from "@/api/system/user.js";
  import {
    safeContingencyPlanListPage,
    safeContingencyPlanAdd,
    safeContingencyPlanUpdate,
    safeContingencyPlanDel,
  } from "@/api/safeProduction/emergencyPlanReview.js";

  // 表单验证规则
  const rules = {
    planCode: [
      { required: true, message: "请输入应急预案编码", trigger: "blur" },
    ],
    applyScope: [
      { required: true, message: "请选择适用范围", trigger: "change" },
    ],
    planType: [{ required: true, message: "请选择预案类型", trigger: "change" }],
    planName: [
      { required: true, message: "请输入应急预案名称", trigger: "blur" },
    ],
    publishTime: [
      { required: true, message: "请选择发布生效时间", trigger: "change" },
    ],
    coreResponsorUserId: [
      { required: true, message: "请选择核心责任人", trigger: "change" },
    ],
  };

  // 响应式数据
  const data = reactive({
    searchForm: {
      planName: "",
      planType: "",
    },
    tableLoading: false,
    page: {
      current: 1,
      size: 20,
      total: 0,
    },
    tableData: [],
    selectedIds: [],
    form: {
      planCode: "", // 预案编号
      applyScope: [], // 适用范围
      planType: "", // 预案类型
      planName: "", // 预案名称
      publishTime: "", // 发布时间
      coreResponsorUserId: "", // 核心负责人用户ID
      coreResponsorUserName: "", // 核心负责人用户名
      remark: "", // 备注
      execSteps: "", // 执行步骤
    },
    dialogVisible: false,
    dialogTitle: "",
    dialogType: "add",
    viewDialogVisible: false,
    currentKnowledge: {},
  });

  const {
    searchForm,
    tableLoading,
    page,
    tableData,
    selectedIds,
    form,
    dialogVisible,
    dialogTitle,
    dialogType,
    viewDialogVisible,
    currentKnowledge,
  } = toRefs(data);

  // 表单引用
  const formRef = ref();
  const execStepsList = ref([]);

  // 表格列配置
  const tableColumn = ref([
    {
      label: "应急预案编码",
      prop: "planCode",
      showOverflowTooltip: true,
    },
    {
      label: "应急预案名称",
      prop: "planName",
      showOverflowTooltip: true,
    },
    {
      label: "发布生效时间",
      prop: "publishTime",
      showOverflowTooltip: true,
    },
    {
      label: "核心责任人",
      prop: "coreResponsorUserName",
      showOverflowTooltip: true,
    },
    {
      label: "预案类型",
      prop: "planType",
      showOverflowTooltip: true,
      formatData: params => {
        return emergencyPlanTypeLabel(params);
      },
    },
    {
      label: "备注",
      prop: "remark",
      showOverflowTooltip: true,
    },
    {
      dataType: "action",
      label: "操作",
      align: "center",
      fixed: "right",
      width: 200,
      operation: [
        {
          name: "编辑",
          type: "text",
          clickFun: row => {
            openForm("edit", row);
          },
        },
        {
          name: "查看",
          type: "text",
          clickFun: row => {
            viewKnowledge(row);
          },
        },
      ],
    },
  ]);
  const userList = ref([]);
  // 生命周期
  onMounted(() => {
    userListNoPage().then(res => {
      userList.value = res.data;
    });
    getList();
    startAutoRefresh();
  });
  const handleChange = userId => {
    const selectedUser = userList.value.find(user => user.userId === userId);
    if (selectedUser) {
      form.value.coreResponsorUserName = selectedUser.nickName;
    }
  };

  // 应急处置步骤管理
  const addExecStep = () => {
    const stepNumber = execStepsList.value.length + 1;
    execStepsList.value.push({
      step: `步骤${stepNumber}`,
      description: "",
    });
  };

  const removeExecStep = index => {
    execStepsList.value.splice(index, 1);
  };

  const initExecSteps = execSteps => {
    if (execSteps) {
      try {
        execStepsList.value = JSON.parse(execSteps);
      } catch (e) {
        execStepsList.value = [];
      }
    } else {
      execStepsList.value = [];
    }
  };
  // 开始自动刷新
  const startAutoRefresh = () => {
    setInterval(() => {
      getList();
    }, 600000); // 10分钟刷新一次 (10 * 60 * 1000 = 600000ms)
  };

  // 查询数据
  const handleQuery = () => {
    page.value.current = 1;
    getList();
  };

  const getList = () => {
    tableLoading.value = true;
    safeContingencyPlanListPage({ ...page.value, ...searchForm.value })
      .then(res => {
        tableLoading.value = false;
        tableData.value = res.data.records;
        page.value.total = res.data.total;
      })
      .catch(err => {
        tableLoading.value = false;
      });
  };

  // 分页处理
  const pagination = obj => {
    page.value.current = obj.page;
    page.value.size = obj.limit;
    getList();
  };

  // 选择变化处理
  const handleSelectionChange = selection => {
    selectedIds.value = selection.map(item => item.id);
  };

  // 打开表单
  const openForm = (type, row = null) => {
    dialogType.value = type;
    if (type === "add") {
      dialogTitle.value = "新增应急预案";
      // 重置表单
      Object.assign(form.value, {
        planCode: "", // 预案编号
        applyScope: [], // 适用范围
        planType: "", // 预案类型
        planName: "", // 预案名称
        publishTime: "", // 发布时间
        coreResponsorUserId: "", // 核心负责人用户ID
        coreResponsorUserName: "", // 核心负责人用户名
        remark: "", // 备注
        execSteps: "", // 执行步骤
      });
      initExecSteps("");
    } else if (type === "edit" && row) {
      dialogTitle.value = "编辑应急预案";
      Object.assign(form.value, {
        id: row.id,
        planCode: row.planCode, // 预案编号
        applyScope: row.applyScope ? row.applyScope.split(",") : [], // 适用范围
        planType: row.planType, // 预案类型
        planName: row.planName, // 预案名称
        publishTime: row.publishTime, // 发布时间
        coreResponsorUserId: row.coreResponsorUserId, // 核心负责人用户ID
        coreResponsorUserName: row.coreResponsorUserName, // 核心负责人用户名
        remark: row.remark, // 备注
        execSteps: row.execSteps, // 执行步骤
      });
      initExecSteps(row.execSteps);
    }
    dialogVisible.value = true;
  };

  // 查看应急预案详情
  const viewKnowledge = row => {
    currentKnowledge.value = { ...row };
    viewDialogVisible.value = true;
  };
  const getApplyScopeLabel = scope => {
    const scopeMap = {
      all: "全体员工",
      manager: "管理层",
      hr: "人事部门",
      finance: "财务部门",
      tech: "技术部门",
    };
    return scopeMap[scope] || scope;
  };

  // 获取类型标签类型
  const getTypeTagType = type => {
    const typeMap = {
      contract: "success",
      approval: "warning",
      solution: "primary",
      experience: "info",
      guide: "danger",
    };
    return typeMap[type] || "info";
  };

  // 获取类型标签文本
  const getTypeLabel = type => {
    return getKnowledgeTypeLabel(type);
  };

  // 获取效率标签类型
  const getEfficiencyTagType = efficiency => {
    const typeMap = {
      high: "success",
      medium: "warning",
      low: "info",
    };
    return typeMap[efficiency] || "info";
  };

  // 获取效率标签文本
  const getEfficiencyLabel = efficiency => {
    const efficiencyMap = {
      high: "显著提升",
      medium: "一般提升",
      low: "轻微提升",
    };
    return efficiencyMap[efficiency] || efficiency;
  };

  // 获取效率提升百分比
  const getEfficiencyScore = efficiency => {
    const scoreMap = {
      high: 40,
      medium: 25,
      low: 15,
    };
    return scoreMap[efficiency] || 0;
  };

  // 获取平均节省时间
  const getTimeSaved = efficiency => {
    const timeMap = {
      high: "2-3天",
      medium: "1-2天",
      low: "0.5-1天",
    };
    return timeMap[efficiency] || "未知";
  };
  const { proxy } = getCurrentInstance();
  const { emergency_plan_type } = proxy.useDict("emergency_plan_type");
  const emergencyPlanTypeOptions = computed(
    () => emergency_plan_type?.value || []
  );
  const emergencyPlanTypeLabel = val => {
    const item = emergencyPlanTypeOptions.value.find(
      i => String(i.value) === String(val)
    );
    return item ? item.label : val;
  };
  // 提交应急预案表单
  const submitForm = async () => {
    try {
      await formRef.value.validate();

      // 验证应急处置步骤
      for (let i = 0; i < execStepsList.value.length; i++) {
        const step = execStepsList.value[i];
        if (!step.step || !step.step.trim()) {
          ElMessage.error(`第${i + 1}条步骤的"步骤"不能为空`);
          return;
        }
        if (!step.description || !step.description.trim()) {
          ElMessage.error(`第${i + 1}条步骤的"措施"不能为空`);
          return;
        }
      }

      // 将应急处置步骤转换为JSON字符串
      form.value.execSteps = JSON.stringify(execStepsList.value);
      if (dialogType.value === "add") {
        // 新增应急预案
        form.value.applyScope = form.value.applyScope.join(",");
        safeContingencyPlanAdd({ ...form.value })
          .then(res => {
            if (res.code == 200) {
              ElMessage.success("添加成功");
              dialogVisible.value = false;
              getList();
            }
          })
          .catch(err => {
            ElMessage.error(err.msg);
          });
      } else {
        form.value.applyScope = form.value.applyScope.join(",");
        safeContingencyPlanUpdate({ ...form.value })
          .then(res => {
            if (res.code == 200) {
              ElMessage.success("更新成功");
              dialogVisible.value = false;
              getList();
            }
          })
          .catch(err => {
            ElMessage.error(err.msg);
          });
      }
    } catch (error) {
      console.error("表单验证失败:", error);
    }
  };

  // 删除应急预案
  const handleDelete = () => {
    if (selectedIds.value.length === 0) {
      ElMessage.warning("请选择要删除的应急预案");
      return;
    }

    ElMessageBox.confirm("选中的内容将被删除，是否确认删除？", "删除", {
      confirmButtonText: "确认",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        // console.log(selectedIds.value);
        safeContingencyPlanDel(selectedIds.value).then(res => {
          if (res.code == 200) {
            ElMessage.success("删除成功");
            selectedIds.value = [];
            getList();
          }
        });
      })
      .catch(() => {
        // 用户取消
      });
  };

  // 导出

  // 字典工具
  const knowledgeTypeOptions = computed(() => knowledge_type?.value || []);
  const getKnowledgeTypeLabel = val => {
    const item = knowledgeTypeOptions.value.find(
      i => String(i.value) === String(val)
    );
    return item ? item.label : val;
  };
  const getKnowledgeTypeTagType = val => {
    const item = knowledgeTypeOptions.value.find(
      i => String(i.value) === String(val)
    );
    return item?.elTagType || "info";
  };
  const handleExport = () => {
    proxy.download(
      "/knowledgeBase/export",
      { ...searchForm.value },
      "应急预案库.xlsx"
    );
  };
</script>

<style scoped>
  .auto-refresh-info {
    margin-bottom: 15px;
  }

  .auto-refresh-info .el-alert {
    border-radius: 8px;
  }

  .dialog-footer {
    text-align: right;
  }

  .knowledge-detail {
    padding: 20px 0;
  }

  .detail-title {
    font-size: 18px;
    font-weight: bold;
    color: #303133;
  }

  .detail-section {
    margin-top: 24px;
  }

  .detail-section h4 {
    margin: 0 0 12px 0;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    border-left: 4px solid #409eff;
    padding-left: 12px;
  }

  .detail-content {
    background: #f8f9fa;
    padding: 16px;
    border-radius: 6px;
    line-height: 1.6;
    color: #606266;
    white-space: pre-wrap;
  }

  .key-points {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .usage-stats {
    margin-top: 16px;
  }

  .stat-item {
    text-align: center;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
  }

  .stat-number {
    font-size: 24px;
    font-weight: bold;
    color: #409eff;
    margin-bottom: 8px;
  }

  .stat-label {
    font-size: 14px;
    color: #909399;
  }

  .exec-steps-container {
    border: 1px solid #e4e7ed;
    border-radius: 8px;
    padding: 20px;
    background-color: #f9fafc;
    margin-top: 10px;
  }

  .exec-step-item {
    margin-bottom: 12px;
    padding: 12px;
    background-color: #ffffff;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    transition: all 0.3s ease;
  }

  .exec-step-item:hover {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    border-color: #c6e2ff;
  }

  .step-header {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .exec-step-view {
    margin-bottom: 16px;
    padding-left: 24px;
    position: relative;
    line-height: 1.6;
  }

  .exec-step-view::before {
    content: "";
    position: absolute;
    left: 10px;
    top: 20px;
    bottom: -16px;
    width: 2px;
    background-color: #eaeaea;
  }

  .exec-step-view:last-child::before {
    display: none;
  }

  .step-number {
    position: absolute;
    left: 0;
    top: 0;
    width: 20px;
    height: 20px;
    line-height: 20px;
    text-align: center;
    font-weight: bold;
    color: #ffffff;
    background-color: #409eff;
    border-radius: 50%;
    font-size: 12px;
    z-index: 1;
  }

  .step-title {
    font-weight: 600;
    margin-right: 8px;
    color: #395a9c;
  }

  .no-data {
    color: #909399;
    font-style: italic;
    text-align: center;
    padding: 20px;
    background-color: #f8f9fa;
    border-radius: 4px;
    margin-top: 10px;
  }
</style>
