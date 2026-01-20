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
            <el-form-item label="工序：" prop="processId">
              <el-select 
                v-model="form.processId" 
                placeholder="请选择工序" 
                clearable 
                @change="handleProcessChange"
                style="width: 100%"
              >
                <el-option
                  v-for="item in processOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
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
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="规格型号：" prop="model">
              <el-input v-model="form.model" placeholder="请输入" clearable/>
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
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="单位：" prop="unit">
              <el-input v-model="form.unit" placeholder="请输入" clearable/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数量：" prop="quantity">
              <el-input-number :step="0.01" :min="0" style="width: 100%" v-model="form.quantity" placeholder="请输入" clearable :precision="2"/>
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
            <el-form-item label="检测结果：" prop="checkResult">
              <el-select v-model="form.checkResult">
                <el-option label="合格" value="合格" />
                <el-option label="不合格" value="不合格" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="30">
          <el-col :span="12">
            <el-form-item label="检验员：" prop="checkName">
							<el-select v-model="form.checkName" placeholder="请选择" clearable>
								<el-option v-for="item in userList" :key="item.nickName" :label="item.nickName"
													 :value="item.nickName"/>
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
import {ref, reactive, toRefs, getCurrentInstance, nextTick} from "vue";
import {getOptions} from "@/api/procurementManagement/procurementLedger.js";
import {productTreeList} from "@/api/basicData/product.js";
import {productProcessListPage} from "@/api/basicData/productProcess.js";
import {qualityInspectAdd, qualityInspectUpdate} from "@/api/qualityManagement/rawMaterialInspection.js";
import {qualityInspectDetailByProductId, getQualityTestStandardParamByTestStandardId} from "@/api/qualityManagement/metricMaintenance.js";
import {userListNoPage} from "@/api/system/user.js";
import {qualityInspectParamInfo} from "@/api/qualityManagement/qualityInspectParam.js";
const { proxy } = getCurrentInstance()
const emit = defineEmits(['close'])

const dialogFormVisible = ref(false);
const operationType = ref('')
const data = reactive({
  form: {
    checkTime: "",
    processId: "",
    checkName: "",
    productName: "",
    productId: "",
    model: "",
    testStandardId: "",
    unit: "",
    quantity: "",
    checkCompany: "",
    checkResult: "",
  },
  rules: {
    checkTime: [{ required: true, message: "请输入", trigger: "blur" },],
    processId: [{ required: true, message: "请选择工序", trigger: "change" }],
    checkName: [{ required: false, message: "请输入", trigger: "blur" }],
    productId: [{ required: true, message: "请输入", trigger: "blur" }],
    model: [{ required: false, message: "请输入", trigger: "blur" }],
    testStandardId: [{required: true, message: "请选择指标", trigger: "change"}],
    unit: [{ required: false, message: "请输入", trigger: "blur" }],
    quantity: [{ required: true, message: "请输入", trigger: "blur" }],
    checkCompany: [{ required: false, message: "请输入", trigger: "blur" }],
    checkResult: [{ required: true, message: "请输入", trigger: "change" }],
  },
});
const userList = ref([]);
const { form, rules } = toRefs(data);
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
const processOptions = ref([]); // 工序下拉框数据
const testStandardOptions = ref([]); // 指标选择下拉框数据

// 获取工序列表
const getProcessList = async () => {
	try {
		const res = await productProcessListPage({ current: 1, size: 1000 })
		if (res?.code === 200) {
			const records = res?.data?.records || []
			processOptions.value = records.map(item => ({
				label: item.processName || item.name || item.label,
				value: item.id || item.processId || item.value
			}))
		}
	} catch (error) {
		console.error('获取工序列表失败:', error)
	}
}

// 打开弹框
const openDialog = async (type, row) => {
	operationType.value = type;
	dialogFormVisible.value = true;
	getOptions().then((res) => {
		supplierList.value = res.data;
	});
	let userLists = await userListNoPage();
	userList.value = userLists.data;
	form.value = {}
	testStandardOptions.value = [];
	tableData.value = [];
	getProductOptions();
	// 先加载工序列表
	await getProcessList();
	if (operationType.value === 'edit') {
		// 先保存 testStandardId，避免被清空
		const savedTestStandardId = row.testStandardId;
		// 先设置表单数据，但暂时清空 testStandardId，等选项加载完成后再设置
		form.value = {...row, testStandardId: ''}
		// 兼容旧数据：如果 row 中有 process 字段，转换为 processId
		if (row.process && !row.processId) {
			// 尝试从 processOptions 中查找匹配的工序
			const processOption = processOptions.value.find(p => p.label === row.process);
			if (processOption) {
				form.value.processId = processOption.value;
			}
		}
		currentProductId.value = row.productId || 0
		// 编辑模式下，先加载指标选项，然后加载参数列表
		if (currentProductId.value) {
			// 先加载指标选项
			let params = {
				productId: currentProductId.value,
				inspectType: 1,
				process: form.value.processId ? processOptions.value.find(p => p.value === form.value.processId)?.label : ''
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
								handleTestStandardChange(matchedOption.id);
							} else {
								// 如果找不到匹配项，尝试直接使用原值
								console.warn('未找到匹配的指标选项，testStandardId:', savedTestStandardId, '可用选项:', testStandardOptions.value);
								form.value.testStandardId = savedTestStandardId;
								handleTestStandardChange(savedTestStandardId);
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
}
const getProductOptions = () => {
  productTreeList().then((res) => {
    productOptions.value = convertIdToValue(res);
  });
};
const getModels = (value) => {
	currentProductId.value = value
  form.value.productName = findNodeById(productOptions.value, value);
	if (currentProductId.value) {
		getList();
	}
};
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
const handleProcessChange = () => {
	// 工序变化时，如果已选择产品，重新加载指标列表
	if (currentProductId.value) {
		getList();
	}
}

// 提交产品表单
const submitForm = () => {
  proxy.$refs.formRef.validate(valid => {
    if (valid) {
      form.value.inspectType = 1
			// 将 processId 转换为 process 名称（如果后端需要 process 字段）
			const processName = form.value.processId ? processOptions.value.find(p => p.value === form.value.processId)?.label : '';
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
	// 获取工序名称
	const processName = form.value.processId ? processOptions.value.find(p => p.value === form.value.processId)?.label : '';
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