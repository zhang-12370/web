<template>
  <div class="app-container">
    <div class="search_form">
      <div>
        <span class="search_title">危险源名称：</span>
        <el-input v-model="searchForm.name"
                  style="width: 240px"
                  placeholder="请输入危险源名称搜索"
                  @change="handleQuery"
                  clearable
                  :prefix-icon="Search" />
        <span class="search_title ml10">危险源类型：</span>
        <el-select v-model="searchForm.type"
                   clearable
                   @change="handleQuery"
                   style="width: 240px">
          <el-option v-for="item in knowledgeTypeOptions"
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
                   @click="openForm('add')">去领用</el-button>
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
                @pagination="pagination1"
                :total="page.total"></PIMTable>
    </div>
    <!-- 新增/编辑知识弹窗 -->
    <el-dialog v-model="dialogVisible"
               :title="dialogTitle"
               width="800px"
               :close-on-click-modal="false">
      <el-form ref="formRef"
               v-if="dialogType === 'add'"
               :model="form"
               :rules="rules"
               label-width="140px"
               label-position="top">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="危险源"
                          prop="safeHazardId">
              <el-input v-model="valueItem.name"
                        readonly
                        @click="openSafeHazardSelect"
                        placeholder="请选择危险源" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所在位置"
                          prop="location">
              <el-input v-model="valueItem.location"
                        disabled
                        placeholder="自动带出" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="危险源类型"
                          prop="type">
              <el-input v-model="valueItem.type"
                        disabled
                        placeholder="自动带出" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="风险等级"
                          prop="riskLevel">
              <el-input v-model="valueItem.riskLevel"
                        disabled
                        placeholder="自动带出" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="库存数量"
                          prop="stockQty">
              <el-input v-model="valueItem.stockQty"
                        disabled
                        placeholder="自动带出" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="领用用途"
                          prop="applyPurpose">
              <el-input v-model="form.applyPurpose"
                        placeholder="请输入领用用途" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="领用数量"
                          prop="applyQty">
              <el-input v-model="form.applyQty"
                        type="number"
                        min="0"
                        @input="handleApplyQtyChange"
                        placeholder="请输入领用数量" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="领用人"
                          prop="applyUserId">
              <el-select v-model="form.applyUserId"
                         disabled
                         placeholder="请选择"
                         clearable>
                <el-option v-for="item in userList"
                           :key="item.userId"
                           :label="item.nickName"
                           :value="item.userId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="领用时间"
                          prop="applyTime">
              <el-date-picker style="width: 100%"
                              disabled
                              v-model="form.applyTime"
                              value-format="YYYY-MM-DD"
                              format="YYYY-MM-DD"
                              type="date"
                              placeholder="请选择"
                              clearable />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-descriptions :column="2"
                       style="margin-bottom: 20px"
                       v-if="dialogType === 'edit' || dialogType === 'view'"
                       border>
        <el-descriptions-item label="危险源编码">
          <span>{{ form.code }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="危险源名称">
          <span>{{ form.name }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="危险源类型">
          <el-tag type="info">
            {{ getTypeLabel(form.type) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="所在位置">
          <span>{{ form.location }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="风险等级">
          <el-tag :type="getTypeTagType(form.riskLevel)">
            {{ form.riskLevel }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="领用用途">
          <span>{{ form.applyPurpose }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="领用时间">
          <span>{{ form.applyTime }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="领用数量">
          <span>{{ form.applyQty }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="领用人">
          <span>{{ form.applyUserName }}</span>
        </el-descriptions-item>
        <el-descriptions-item v-if="dialogType === 'view' && form.returnUserId"
                              label="归还人">
          <span>{{ form.returnUserName }}</span>
        </el-descriptions-item>
        <el-descriptions-item v-if="dialogType === 'view' && form.returnTime"
                              label="归还时间">
          <span>{{ form.returnTime }}</span>
        </el-descriptions-item>
        <el-descriptions-item v-if="dialogType === 'view' && form.returnUserId"
                              label="归还情况说明">
          <span>{{ form.returnRemark }}</span>
        </el-descriptions-item>
      </el-descriptions>
      <el-form ref="formRef1"
               v-if="dialogType === 'edit'"
               :model="form"
               :rules="rules1"
               label-width="140px"
               label-position="top">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="归还人"
                          prop="returnUserId">
              <el-select v-model="form.returnUserId"
                         disabled
                         placeholder="请选择"
                         clearable>
                <el-option v-for="item in userList"
                           :key="item.userId"
                           :label="item.nickName"
                           :value="item.userId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="归还时间"
                          prop="returnTime">
              <el-date-picker style="width: 100%"
                              disabled
                              v-model="form.returnTime"
                              value-format="YYYY-MM-DD"
                              format="YYYY-MM-DD"
                              type="date"
                              placeholder="请选择"
                              clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="归还情况说明"
                      prop="applyPurpose">
          <el-input v-model="form.returnRemark"
                    type="textarea"
                    :rows="4"
                    placeholder="请输入归还情况说明" />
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
    <!-- 危险源选择弹窗 -->
    <el-dialog v-model="safeHazardSelectVisible"
               title="选择危险源"
               width="800px"
               :close-on-click-modal="false">
      <div>
        <el-table :data="safeHazardList"
                  border
                  ref="safeHazardTableRef"
                  v-loading="safeHazardLoading"
                  :selection="selectedSafeHazardIds"
                  @selection-change="handleSafeHazardSelectionChange"
                  style="width: 100%">
          <el-table-column type="selection"
                           width="55"
                           :selectable="isSelectable" />
          <el-table-column prop="code"
                           label="危险源编码"
                           width="180"
                           show-overflow-tooltip />
          <el-table-column prop="name"
                           label="危险源名称"
                           show-overflow-tooltip />
          <el-table-column prop="type"
                           label="危险源类型"
                           width="120"
                           show-overflow-tooltip>
            <template #default="scope">
              {{ getTypeLabel(scope.row.type) }}
            </template>
          </el-table-column>
          <el-table-column prop="location"
                           label="所在位置"
                           width="180"
                           show-overflow-tooltip />
          <el-table-column prop="riskLevel"
                           label="风险等级"
                           width="100">
            <template #default="scope">
              <el-tag :type="getTypeTagType(scope.row.riskLevel)">
                {{ scope.row.riskLevel }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="stockQty"
                           label="库存数量"
                           width="100" />
        </el-table>
        <pagination :total="safeHazardPage.total"
                    style="margin-top: 20px"
                    layout="total, sizes, prev, pager, next, jumper"
                    :page="safeHazardPage.current"
                    :limit="safeHazardPage.size"
                    @pagination="safeHazardPagination" />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary"
                     @click="handleSafeHazardSelect">确定</el-button>
          <el-button @click="safeHazardSelectVisible = false">取消</el-button>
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
  import pagination from "@/components/PIMTable/Pagination.vue";
  import { userListNoPage } from "@/api/system/user.js";
  import { safeHazardListPage } from "@/api/safeProduction/hazardSourceLedger.js";
  import {
    safeHazardRecordListPage,
    safeHazardRecordDel,
    safeHazardRecordAdd,
    safeHazardRecordUpdate,
  } from "@/api/safeProduction/hazardousMaterialsControl.js";
  import dayjs from "dayjs";
  import useUserStore from "@/store/modules/user";
  const userStore = useUserStore();
  // 表单验证规则
  const rules = {
    applyPurpose: [
      { required: true, message: "请输入领用用途", trigger: "blur" },
    ],
    applyQty: [{ required: true, message: "请输入领用数量", trigger: "blur" }],
    safeHazardId: [
      { required: true, message: "请选择危险源", trigger: "change" },
    ],
  };
  const rules1 = {
    returnRemark: [
      { required: true, message: "请输入归还情况说明", trigger: "blur" },
    ],
  };
  // 响应式数据
  const data = reactive({
    searchForm: {
      name: "",
      type: "",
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
      applyPurpose: "", // 领用用途
      applyTime: "", // 领用时间
      applyQty: "", // 领用数量
      applyUserId: "", // 领用人ID
      safeHazardId: "", // 危险源ID
    },
    dialogVisible: false,
    dialogTitle: "",
    dialogType: "add",
    viewDialogVisible: false,
    currentKnowledge: {},
    safeHazardSelectVisible: false,
    safeHazardList: [],
    safeHazardLoading: false,
    safeHazardPage: {
      current: 1,
      size: 10,
      total: 0,
    },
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
    safeHazardSelectVisible,
    safeHazardList,
    safeHazardLoading,
    safeHazardPage,
  } = toRefs(data);
  const valueItem = ref({});

  // 表单引用
  const formRef = ref();
  const formRef1 = ref();
  const riskLevelOptions = ref([
    { value: "低风险", label: "低风险" },
    { value: "一般风险", label: "一般风险" },
    { value: "较大风险", label: "较大风险" },
    { value: "重大风险", label: "重大风险" },
  ]);

  // 表格列配置
  const tableColumn = ref([
    {
      label: "领用单号",
      prop: "materialRecordCode",
      width: 130,
      showOverflowTooltip: true,
    },
    {
      label: "危险源编码",
      prop: "code",
      showOverflowTooltip: true,
    },
    {
      label: "危险源名称",
      prop: "name",
      showOverflowTooltip: true,
    },
    {
      label: "危险源类型",
      prop: "type",
      showOverflowTooltip: true,
      formatData: params => {
        return getTypeLabel(params);
      },
    },
    {
      label: "风险等级",
      prop: "riskLevel",
      showOverflowTooltip: true,
      dataType: "tag",
      formatType: params => {
        const typeMap = {
          低风险: "info",
          一般风险: "info",
          较大风险: "warning",
          重大风险: "danger",
        };
        return typeMap[params] || "info";
      },
    },
    {
      label: "领用用途",
      prop: "applyPurpose",
      showOverflowTooltip: true,
    },
    {
      label: "领用时间",
      prop: "applyTime",
      showOverflowTooltip: true,
    },
    {
      label: "领用数量",
      prop: "applyQty",
      showOverflowTooltip: true,
    },
    {
      label: "归还时间",
      prop: "returnTime",
      showOverflowTooltip: true,
    },
    {
      label: "归还人",
      prop: "returnUserName",
      showOverflowTooltip: true,
    },
    {
      label: "归还情况说明",
      prop: "returnRemark",
      showOverflowTooltip: true,
    },
    {
      label: "所在位置",
      prop: "location",
      showOverflowTooltip: true,
    },
    {
      dataType: "action",
      label: "操作",
      align: "center",
      fixed: "right",
      width: 130,
      operation: [
        {
          name: "归还",
          type: "text",
          clickFun: row => {
            openForm("edit", row);
          },
          disabled: row => row.returnUserId,
        },
        {
          name: "查看",
          type: "text",
          clickFun: row => {
            openForm("view", row);
          },
        },
      ],
    },
  ]);
  const userList = ref([]);
  // 生命周期
  onMounted(() => {
    getCurrentFactoryName();
    getList();
    startAutoRefresh();
    userListNoPage().then(res => {
      userList.value = res.data;
    });
  });
  const currentUserId = ref("");
  const currentUserName = ref("");
  const getCurrentFactoryName = async () => {
    let res = await userStore.getInfo();
    currentUserId.value = res.user.userId;
    currentUserName.value = res.user.nickName;
  };

  // 处理用户选择变化
  const handleUserChange = userId => {
    const selectedUser = userList.value.find(user => user.userId === userId);
    if (selectedUser) {
      form.value.principalUser = selectedUser.nickName;
      form.value.principalMobile = selectedUser.phonenumber;
    }
  };
  const handleApplyQtyChange = () => {
    if (Number(form.value.applyQty) < 0) {
      ElMessage.error("领用数量不能小于0");
      form.value.applyQty = 0;
      return;
    }
    if (form.value.applyQty > valueItem.value.stockQty) {
      ElMessage.error("领用数量不能大于库存数量");
      form.value.applyQty = "";
    }
  };
  const selectedSafeHazardIds = ref([]);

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
    safeHazardRecordListPage({ ...page.value, ...searchForm.value })
      .then(res => {
        tableLoading.value = false;
        tableData.value = res.data.records;
        page.value.total = res.data.total;
      })
      .catch(err => {
        tableLoading.value = false;
      });
  };
  const openSafeHazardSelect = async () => {
    await fetchSafeHazardList();
    safeHazardSelectVisible.value = true;
  };

  const fetchSafeHazardList = () => {
    safeHazardLoading.value = true;
    return safeHazardListPage({
      current: safeHazardPage.value.current,
      size: safeHazardPage.value.size,
    })
      .then(res => {
        safeHazardList.value = res.data.records;
        safeHazardPage.value.total = res.data.total;
      })
      .finally(() => {
        safeHazardLoading.value = false;
      });
  };

  const isSelectable = row => {
    // 只有库存数量大于0的行才能被选择
    return Number(row.stockQty) > 0;
  };

  const handleSafeHazardSelectionChange = selection => {
    // 只保留最后一个选中的项
    if (selection.length > 1) {
      const lastSelected = selection[selection.length - 1];
      selectedSafeHazardIds.value = [lastSelected];
      proxy.$refs.safeHazardTableRef.clearSelection();
      proxy.$refs.safeHazardTableRef.toggleRowSelection(lastSelected, true);
    } else if (selection.length === 1) {
      selectedSafeHazardIds.value = [selection[0]];
    } else {
      selectedSafeHazardIds.value = [];
    }
  };

  const handleSafeHazardSelect = () => {
    if (!selectedSafeHazardIds.value.length) {
      ElMessage.error("请选择一个危险源");
      return;
    }

    valueItem.value = {
      ...selectedSafeHazardIds.value[0],
    };
    valueItem.value.type = getTypeLabel(valueItem.value.type);
    form.value.safeHazardId = selectedSafeHazardIds.value[0].id;
    safeHazardSelectVisible.value = false;
  };

  const safeHazardPagination = obj => {
    safeHazardPage.value.current = obj.page;
    safeHazardPage.value.size = obj.limit;
    fetchSafeHazardList();
  };

  // 分页处理
  const pagination1 = obj => {
    page.value.current = obj.page;
    page.value.size = obj.limit;
    getList();
  };

  // 选择变化处理
  const handleSelectionChange = selection => {
    // 主表格也只保留最后一个选中的项
    if (selection.length > 1) {
      const lastSelected = selection[selection.length - 1];
      selectedIds.value = [lastSelected.id];
    } else if (selection.length === 1) {
      selectedIds.value = [selection[0].id];
    } else {
      selectedIds.value = [];
    }
  };

  // 打开表单
  const openForm = (type, row = null) => {
    dialogType.value = type;
    if (type === "add") {
      dialogTitle.value = "领用危险源";
      // 重置表单
      form.value = {};
      Object.assign(form.value, {
        applyPurpose: "", // 领用用途
        applyTime: dayjs().format("YYYY-MM-DD"), // 领用时间
        applyQty: "", // 领用数量
        applyUserId: currentUserId.value, // 领用人ID
        safeHazardId: "", // 危险源ID
      });
      valueItem.value = {};
    } else if (type === "edit" && row) {
      dialogTitle.value = "归还";
      Object.assign(form.value, {
        id: row.id, // 主键ID
        materialRecordCode: row.materialRecordCode, // 单号
        applyPurpose: row.applyPurpose, // 领用用途
        applyTime: row.applyTime, // 领用时间
        applyQty: row.applyQty, // 领用数量
        applyUserId: row.applyUserId, // 领用人ID
        safeHazardId: row.safeHazardId, // 危险源ID
        applyUserName: row.applyUserName, // 领用人姓名
        code: row.code, // 危险源编码
        name: row.name, // 危险源名称
        type: row.type, // 危险源类型
        location: row.location, // 所在位置
        riskLevel: row.riskLevel, // 风险等级
        type: row.type, // 危险源类型
        returnTime: dayjs().format("YYYY-MM-DD"), // 归还时间
        returnUserName: "", // 归还人姓名
        returnUserId: currentUserId.value, // 归还人ID
        returnRemark: "", // 归还情况说明
      });
    } else if (type === "view") {
      dialogTitle.value = "查看";
      form.value = { ...row };
    }
    dialogVisible.value = true;
  };

  // 查看危险源详情
  const viewKnowledge = row => {
    currentKnowledge.value = { ...row };
    viewDialogVisible.value = true;
  };

  // 获取类型标签类型
  const getTypeTagType = type => {
    const typeMap = {
      较大风险: "warning",
      低风险: "info",
      一般风险: "info",
      重大风险: "danger",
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

  // 提交危险源表单
  const submitForm = async () => {
    try {
      if (dialogType.value === "add") {
        await formRef.value.validate();
        safeHazardRecordAdd({ ...form.value })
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
      } else if (dialogType.value === "edit") {
        await formRef1.value.validate();
        safeHazardRecordUpdate({ ...form.value })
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
      } else if (dialogType.value === "view") {
        // 查看模式下不提交表单
        dialogVisible.value = false;
      }
    } catch (error) {
      console.error("表单验证失败:", error);
    }
  };

  // 删除危险源记录
  const handleDelete = () => {
    if (selectedIds.value.length === 0) {
      ElMessage.warning("请选择要删除的记录");
      return;
    }

    ElMessageBox.confirm("选中的内容将被删除，是否确认删除？", "删除", {
      confirmButtonText: "确认",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        // console.log(selectedIds.value);
        safeHazardRecordDel(selectedIds.value).then(res => {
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
  const { proxy } = getCurrentInstance();
  const { hazard_source_type } = proxy.useDict("hazard_source_type");

  // 字典工具
  const knowledgeTypeOptions = computed(() => hazard_source_type?.value || []);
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
      "知识库.xlsx"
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

  :deep(.danger-row td) {
    color: #e95a66 !important;
  }
</style>
