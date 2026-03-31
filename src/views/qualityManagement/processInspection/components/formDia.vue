<template>
  <div>
    <el-dialog
        v-model="dialogFormVisible"
        :title="operationType === 'add' ? '新增过程检验' : '编辑过程检验'"
        width="70%"
        @close="closeDia"
    >
      <el-form :model="form" label-width="140px" label-position="top" :rules="rules" ref="formRef">
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="工序：" prop="process">
              <el-select v-model="form.process" placeholder="请选择工序" clearable :disabled="processQuantityDisabled" style="width: 100%">
                <el-option v-for="item in processList" :key="item.name" :label="item.name" :value="item.name"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品名称：" prop="productId">
              <el-tree-select
                  v-model="form.productId"
                  placeholder="请选择"
                  clearable
                  check-strictly
                  @change="getModels"
                  :data="productOptions"
                  :render-after-expand="false"
                  :disabled="operationType === 'edit'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="规格型号：" prop="productModelId">
              <el-select v-model="form.productModelId" placeholder="请选择" clearable :disabled="operationType === 'edit'"
                         filterable readonly @change="handleChangeModel">
                <el-option v-for="item in modelOptions" :key="item.id" :label="item.model" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指标选择：" prop="testStandardId">
              <el-select
                  v-model="form.testStandardId"
                  placeholder="请选择指标"
                  clearable
                  @change="handleTestStandardChange"
                  style="width: 100%"
              >
                <el-option
                    v-for="item in testStandardOptions"
                    :key="item.id"
                    :label="item.standardName || item.standardNo"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="料号：" prop="materialCode">
              <el-input v-model="form.materialCode" placeholder="请输入" disabled/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="不良数量：" prop="defectiveQuantity">
              <el-input-number
                  :step="0.01"
                  :min="0"
                  :max="getMaxDefectiveQuantity()"
                  style="width: 100%"
                  v-model="form.defectiveQuantity"
                  placeholder="请输入"
                  clearable
                  :precision="2"

              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="单位：" prop="unit">
              <el-input v-model="form.unit" placeholder="请输入" disabled/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="合格数量：" prop="qualifiedQuantity">
              <el-input-number :step="0.01" :min="0" style="width: 100%" v-model="form.qualifiedQuantity" placeholder="请输入" clearable :precision="2" disabled/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="不良原因：" prop="defectiveReason">
              <el-select v-model="form.defectiveReason" placeholder="请选择" clearable style="width: 100%">
                <el-option
                    v-for="dict in defective_reason"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                />
              </el-select>
            </el-form-item>

          </el-col>

          <el-col :span="12">
            <el-form-item label="数量：" prop="quantity">
              <el-input-number :step="0.01" :min="0" style="width: 100%" v-model="form.quantity" placeholder="请输入" clearable :precision="2" :disabled="operationType !== 'add'"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="检测单位：" prop="checkCompany">
              <el-input v-model="form.checkCompany" placeholder="请输入" clearable/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="检验员：" prop="checkName">
              <el-select v-model="form.checkName" placeholder="请选择" clearable>
                <el-option v-for="item in userList" :key="item.nickName" :label="item.nickName"
                           :value="item.nickName"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测结果：" prop="checkResult">
              <el-select v-model="form.checkResult">
                <el-option label="合格" value="合格" />
                <el-option label="不合格" value="不合格" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测日期：" prop="checkTime">
              <el-date-picker
                  v-model="form.checkTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
                  format="YYYY-MM-DD"
                  clearable
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
			<PIMTable
				rowKey="id"
				:column="tableColumn"
				:tableData="tableData"
				:tableLoading="tableLoading"
				height="400"
			>
				<template #slot="{ row }">
					<el-input v-model="row.testValue" clearable/>
				</template>
			</PIMTable>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确认</el-button>
          <el-button @click="closeDia">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {ref, reactive, toRefs, computed, getCurrentInstance, nextTick, watch} from "vue";
import {getOptions} from "@/api/procurementManagement/procurementLedger.js";
import {modelList, productTreeList} from "@/api/basicData/product.js";
import {qualityInspectAdd, qualityInspectUpdate} from "@/api/qualityManagement/rawMaterialInspection.js";
import {qualityInspectDetailByProductId, getQualityTestStandardParamByTestStandardId} from "@/api/qualityManagement/metricMaintenance.js";
import {userListNoPage} from "@/api/system/user.js";
import {qualityInspectParamInfo} from "@/api/qualityManagement/qualityInspectParam.js";
import { list } from "@/api/productionManagement/productionProcess";
import { useDict } from "@/utils/dict.js";
const { proxy } = getCurrentInstance()
const emit = defineEmits(['close'])

// 获取字典数据
const { defective_reason } = useDict('defective_reason');

const dialogFormVisible = ref(false);
const operationType = ref('')
const data = reactive({
  form: {
    checkTime: "",
    process: "",
    checkName: "",
    productName: "",
    productId: "",
    productModelId: "",
    model: "",
    testStandardId: "",
    unit: "",
    materialCode: "",
    quantity: "",
    defectiveQuantity: "",
    defectiveReason: "",
    checkCompany: "",
    checkResult: "",
  },
  rules: {
    checkTime: [{ required: true, message: "请输入", trigger: "blur" },],
    process: [{ required: true, message: "请选择工序", trigger: "change" }],
    checkName: [{ required: false, message: "请输入", trigger: "blur" }],
    productId: [{ required: true, message: "请输入", trigger: "blur" }],
    productModelId: [{ required: true, message: "请选择", trigger: "change" }],
    testStandardId: [{required: false, message: "请选择指标", trigger: "change"}],
    unit: [{ required: false, message: "请输入", trigger: "blur" }],
    quantity: [{ required: true, message: "请输入", trigger: "blur" }],
    checkCompany: [{ required: false, message: "请输入", trigger: "blur" }],
    checkResult: [{ required: true, message: "请输入", trigger: "change" }],
  },
});
const userList = ref([]);
const { form, rules } = toRefs(data);
// 编辑时：productMainId 或 purchaseLedgerId 任一有值则工序、数量置灰
const processQuantityDisabled = computed(() => {
  const v = form.value || {};
  return !!(v.productMainId != null || v.purchaseLedgerId != null);
});
const processList = ref([]); // 工序下拉列表（工序名称 name）
const supplierList = ref([]);
const productOptions = ref([]);
const tableColumn = ref([
	{
		label: "指标",
		prop: "parameterItem",
	},
	{
		label: "单位",
		prop: "unit",
	},
	{
		label: "标准值",
		prop: "standardValue",
	},
	{
		label: "内控值",
		prop: "controlValue",
	},
	{
		label: "检验值",
		prop: "testValue",
		dataType: 'slot',
		slot: 'slot',
	},
]);
const tableData = ref([]);
const tableLoading = ref(false);
const currentProductId = ref(0);
const testStandardOptions = ref([]); // 指标选择下拉框数据
const modelOptions = ref([]);
// 保存初始的 defectiveQuantity 值（用于计算变化量）
const initialDefectiveQuantity = ref(0);

// 获取不良数量最大值
const getMaxDefectiveQuantity = () => {
  return form.value.quantity || 0;
};

// 监听不良数量变化，自动更新数量
// 当 defectiveQuantity 增加时，quantity 减少；当 defectiveQuantity 减少时，quantity 增加
watch(() => form.value.defectiveQuantity, (newVal, oldVal) => {
  if (newVal > form.value.quantity) {
    form.value.defectiveQuantity = form.value.quantity;
  }
  form.value.qualifiedQuantity = Number((form.value.quantity - newVal).toFixed(2));
});

// 监听总数量变化，自动更新合格数量
watch(() => form.value.quantity, (newVal, oldVal) => {
  const totalQty = Number(newVal) || 0;
  const defectiveQty = Number(form.value.defectiveQuantity) || 0;

  // 确保不良数量不超过总数量
  if (defectiveQty > totalQty) {
    form.value.defectiveQuantity = totalQty;
  }

  // 计算合格数量
  form.value.qualifiedQuantity = Number((totalQty - defectiveQty).toFixed(2));
});

// 打开弹框
const openDialog = async (type, row) => {
	operationType.value = type;
	getOptions().then((res) => {
		supplierList.value = res.data;
	});
	// 加载工序下拉列表
	try {
		const res = await list();
		processList.value = res.data || [];
	} catch (e) {
		console.error("加载工序列表失败", e);
		processList.value = [];
	}
	let userLists = await userListNoPage();
	userList.value = userLists.data;
	// 先重置表单数据（保持字段完整，避免弹窗首次渲染时触发必填红框“闪一下”）
	form.value = {
		checkTime: "",
		process: "",
		checkName: "",
		productName: "",
		productId: "",
		productModelId: "",
		model: "",
		testStandardId: "",
		unit: "",
    materialCode: "",
		quantity: "",
		checkCompany: "",
		checkResult: "",
	}
	testStandardOptions.value = [];
	tableData.value = [];
	// 先确保产品树已加载，否则编辑时产品/规格型号无法反显
	await getProductOptions();
	if (operationType.value === 'edit') {
		// 先保存 testStandardId，避免被清空
		const savedTestStandardId = row.testStandardId;
		// 先设置表单数据，但暂时清空 testStandardId，等选项加载完成后再设置
		form.value = {...row, testStandardId: ''}
		currentProductId.value = row.productId || 0
		// 关键：编辑时加载规格型号下拉选项，才能反显 productModelId
		if (currentProductId.value) {
			try {
				const res = await modelList({ id: currentProductId.value });
				modelOptions.value = res || [];
				// 同步回填 model / unit（有些接口返回的 row 里可能没带全）
				if (form.value.productModelId) {
					handleChangeModel(form.value.productModelId);
				}
			} catch (e) {
				console.error("加载规格型号失败", e);
				modelOptions.value = [];
			}
		}
		// 编辑模式下，先加载指标选项，然后加载参数列表
		if (currentProductId.value) {
			// 先加载指标选项
			let params = {
				productId: currentProductId.value,
				inspectType: 1,
				process: form.value.process || ''
			}
			qualityInspectDetailByProductId(params).then(res => {
				testStandardOptions.value = res.data || [];
				// 使用 nextTick 和 setTimeout 确保选项已经渲染到 DOM
				nextTick(() => {
					setTimeout(() => {
						// 如果编辑数据中有 testStandardId，则设置并加载对应的参数
						if (savedTestStandardId) {
							// 确保类型匹配（item.id 可能是数字或字符串）
							const matchedOption = testStandardOptions.value.find(item => 
								item.id == savedTestStandardId || String(item.id) === String(savedTestStandardId)
							);
							if (matchedOption) {
								// 确保使用匹配项的 id（保持类型一致）
								form.value.testStandardId = matchedOption.id;
								// 编辑保留原检验值，直接拉取原参数数据
								getQualityInspectParamList(row.id);
							} else {
								// 如果找不到匹配项，尝试直接使用原值
								console.warn('未找到匹配的指标选项，testStandardId:', savedTestStandardId, '可用选项:', testStandardOptions.value);
								form.value.testStandardId = savedTestStandardId;
								getQualityInspectParamList(row.id);
							}
						} else {
							// 否则使用旧的逻辑
							getQualityInspectParamList(row.id);
						}
					}, 100);
				});
			});
		} else {
			getQualityInspectParamList(row.id);
		}
	}
	// 最后再打开弹窗，并清理校验态，避免必填提示闪烁
	dialogFormVisible.value = true;
	nextTick(() => {
		proxy.$refs?.formRef?.clearValidate?.();
	});
}
const getProductOptions = () => {
  return productTreeList().then((res) => {
    productOptions.value = convertIdToValue(res);
		return productOptions.value;
  });
};
const getModels = (value) => {
  form.value.productModelId = undefined;
  form.value.unit = undefined;
  form.value.materialCode = undefined;
  modelOptions.value = [];
  currentProductId.value = value
  form.value.productName = findNodeById(productOptions.value, value);
  modelList({ id: value }).then((res) => {
    modelOptions.value = res;
  })
  if (currentProductId.value) {
    getList();
  }
};

const handleChangeModel = (value) => {
  form.value.model = modelOptions.value.find(item => item.id == value)?.model || '';
  form.value.unit = modelOptions.value.find(item => item.id == value)?.unit || '';
  form.value.materialCode = modelOptions.value.find(item => item.id == value)?.materialCode || '';
}

const findNodeById = (nodes, productId) => {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].value === productId) {
      return nodes[i].label; // 找到节点，返回该节点
    }
    if (nodes[i].children && nodes[i].children.length > 0) {
      const foundNode = findNodeById(nodes[i].children, productId);
      if (foundNode) {
        return foundNode; // 在子节点中找到，返回该节点
      }
    }
  }
  return null; // 没有找到节点，返回null
};
function convertIdToValue(data) {
  return data.map((item) => {
    const { id, children, ...rest } = item;
    const newItem = {
      ...rest,
      value: id, // 将 id 改为 value
    };
    if (children && children.length > 0) {
      newItem.children = convertIdToValue(children);
    }
    
    return newItem;
  });
}
// 工序变化处理
// 提交产品表单
const submitForm = () => {
  proxy.$refs.formRef.validate(valid => {
    if (valid) {
      form.value.inspectType = 1
			const processName = form.value.process || '';
			if (operationType.value === "add") {
				tableData.value.forEach((item) => {
					delete item.id
				})
			}
			const data = {
				...form.value, 
				process: processName, // 保留 process 字段以兼容后端
				qualityInspectParams: tableData.value
			}
      if (operationType.value === "add") {
        qualityInspectAdd(data).then(res => {
          proxy.$modal.msgSuccess("提交成功");
          closeDia();
        })
      } else {
        qualityInspectUpdate(data).then(res => {
          proxy.$modal.msgSuccess("提交成功");
          closeDia();
        })
      }
    }
  })
}
const getList = () => {
	if (!currentProductId.value) {
		testStandardOptions.value = [];
		tableData.value = [];
		return;
	}
	const processName = form.value.process || '';
	let params = {
		productId: currentProductId.value,
		inspectType: 1,
		process: processName
	}
	qualityInspectDetailByProductId(params).then(res => {
		// 保存下拉框选项数据
		testStandardOptions.value = res.data || [];
		// 清空表格数据，等待用户选择指标
		tableData.value = [];
		// 清空指标选择
		form.value.testStandardId = '';
	})
}

// 指标选择变化处理
const handleTestStandardChange = (testStandardId) => {
	if (!testStandardId) {
		tableData.value = [];
		return;
	}
	tableLoading.value = true;
	getQualityTestStandardParamByTestStandardId(testStandardId).then(res => {
		tableData.value = res.data || [];
	}).catch(error => {
		console.error('获取标准参数失败:', error);
		tableData.value = [];
	}).finally(() => {
		tableLoading.value = false;
	})
}
const getQualityInspectParamList = (id) => {
	qualityInspectParamInfo(id).then(res => {
		tableData.value = res.data;
	})
}
// 关闭弹框
const closeDia = () => {
  proxy.resetForm("formRef");
  tableData.value = [];
  testStandardOptions.value = [];
  form.value.testStandardId = '';
  dialogFormVisible.value = false;
  emit('close')
};
defineExpose({
  openDialog,
});
</script>

<style scoped>

</style>