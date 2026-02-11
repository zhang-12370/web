<template>
	<div class="app-container">
		<div class="search_form">
			<el-form :inline="true" :model="searchForm">
				<el-form-item label="客户名称">
					<el-input
						v-model="searchForm.customerName"
						style="width: 240px"
						placeholder="请输入名称搜索"
						clearable
						:prefix-icon="Search"
						@change="handleQuery"
					/>
				</el-form-item>
				<el-form-item>
					<el-checkbox
						v-model="searchForm.status"
						label="不显示未开票金额为0"
						@change="handleQuery"
					/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="handleQuery"> 搜索 </el-button>
					<el-button @click="resetForm"> 重置 </el-button>
					<el-button @click="handleExport" style="margin-right: 10px">导出</el-button>
				</el-form-item>
			</el-form>
		</div>
		<div class="table_list">
			<div class="flex justify-between">
				<div></div>
				<div>
					<el-button 
						type="primary" 
						@click="openForm" 
						style="margin-bottom: 8px"
						:disabled="!canInvoice"
					>
						开票登记
					</el-button>
				</div>
			</div>
			<el-table
				:data="tableData"
				:border="true"
				height="calc(100vh - 21em)"
				v-loading="tableLoading"
				:expand-row-keys="expandedRowKeys"
				:row-key="(row) => row.id"
				show-summary
				:summary-method="summarizeMainTable"
				@expand-change="expandChange"
				@selection-change="handleSelectionChange"
			>
				<el-table-column align="center" type="selection" width="55" />
				<el-table-column type="expand">
					<template #default="props">
						<el-table
							:data="props.row.children"
							border
							show-summary
							:summary-method="summarizeChildrenTable"
						>
							<el-table-column
								align="center"
								label="序号"
								type="index"
								width="60"
							/>
							<el-table-column label="产品大类" prop="productCategory" />
							<el-table-column
								label="规格型号"
								prop="specificationModel"
								width="150"
							/>
							<el-table-column label="单位" prop="unit" width="70" />
							<el-table-column label="数量" prop="quantity" width="70" />
							<el-table-column label="税率(%)" prop="taxRate" width="80" />
							<el-table-column
								label="含税单价(元)"
								prop="taxInclusiveUnitPrice"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="含税总价(元)"
								prop="taxInclusiveTotalPrice"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="不含税总价(元)"
								prop="taxExclusiveTotalPrice"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="开票数"
								prop="invoiceNum"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="开票金额(元)"
								prop="invoiceAmount"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="未开票数"
								prop="noInvoiceNum"
								:formatter="formattedNumber"
							/>
							<el-table-column
								label="未开票金额(元)"
								prop="noInvoiceAmount"
								:formatter="formattedNumber"
							/>
						</el-table>
					</template>
				</el-table-column>
				<el-table-column align="center" label="序号" type="index" width="60" />
				<el-table-column
					label="销售合同号"
					prop="salesContractNo"
					show-overflow-tooltip
				/>
<!--				<el-table-column-->
<!--					label="客户合同号"-->
<!--					prop="customerContractNo"-->
<!--					width="200"-->
<!--					show-overflow-tooltip-->
<!--				/>-->
				<el-table-column
					label="客户名称"
					prop="customerName"
					show-overflow-tooltip
				/>
				<el-table-column label="业务员" prop="salesman" show-overflow-tooltip/>
				<el-table-column
					label="合同金额(元)"
					prop="contractAmount"
					show-overflow-tooltip
					:formatter="formattedNumber"
				
				/>
				<el-table-column
					label="已开票金额(元)"
					prop="invoiceTotal"
					show-overflow-tooltip
					:formatter="formattedNumber"
				/>
				<el-table-column
					label="未开票金额(元)"
					prop="noInvoiceAmountTotal"
					show-overflow-tooltip
					width="120"
				>
					<template #default="{ row, column }">
						<el-text type="danger">
							{{ formattedNumber(row, column, row.noInvoiceAmountTotal) }}
						</el-text>
					</template>
				</el-table-column>
			</el-table>
			<pagination
				v-show="total > 0"
				:total="total"
				layout="total, sizes, prev, pager, next, jumper"
				:page="page.current"
				:limit="page.size"
				@pagination="paginationChange"
			/>
		</div>
		<FormDialog
			v-model="dialogFormVisible"
			title="新增开票登记页面"
			:width="'85%'"
			@close="closeDia"
			@confirm="submitForm"
			@cancel="closeDia"
		>
			<el-form
				:model="form"
				label-width="140px"
				label-position="top"
				:rules="rules"
				ref="formRef"
			>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="销售合同号：" prop="salesContractNo">
							<el-input v-model="form.salesContractNo" disabled placeholder="多合同批量处理（具体合同号见产品列表）"></el-input>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="客户名称：" prop="customerName">
							<el-input
								v-model="form.customerName"
								placeholder="自动填充"
								disabled
							></el-input>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="业务员：" prop="salesman">
							<el-input
								v-model="form.salesman"
								placeholder="自动填充"
								disabled
							/>
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="发票号码：" prop="invoiceNo">
							<el-input
								v-model="form.invoiceNo"
								placeholder="请输入"
								clearable
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="开票日期" prop="issueDate">
							<el-date-picker
								style="width: 100%"
								v-model="form.issueDate"
								type="date"
								placeholder="请选择"
								clearable
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row :gutter="30">
					<el-col :span="12">
						<el-form-item label="录入人" prop="createUer">
							<el-input v-model="form.createUer" placeholder="请输入录入人" />
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="录入日期：" prop="createTime">
							<el-date-picker
								style="width: 100%"
								v-model="form.createTime"
								type="date"
								placeholder="请选择"
								clearable
							/>
						</el-form-item>
					</el-col>
					
				</el-row>
				<el-row>
					<el-form-item label="产品信息：" prop="entryDate"> </el-form-item>
				</el-row>
				<el-table
					:data="productData"
					border
					show-summary
					:summary-method="summarizeChildrenTable"
				>
					<el-table-column
						align="center"
						label="序号"
						type="index"
						width="60"
					/>
					<el-table-column label="所属合同" prop="salesContractNo" width="200">
						<template #default="{ row }">
							<el-tag type="primary">{{ row.salesContractNo }}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="产品大类" prop="productCategory" />
					<el-table-column
						label="规格型号"
						prop="specificationModel"
						width="150"
					/>
					<el-table-column label="单位" prop="unit" />
					<el-table-column label="数量" prop="quantity" width="70" />
					<el-table-column label="税率(%)" prop="taxRate" width="80" />
					<el-table-column
						label="含税单价(元)"
						prop="taxInclusiveUnitPrice"
						:formatter="formattedNumber"
						width="200"
					/>
					<el-table-column
						label="含税总价(元)"
						prop="taxInclusiveTotalPrice"
						:formatter="formattedNumber"
						width="200"
					/>
					<el-table-column
						label="不含税总价(元)"
						prop="taxExclusiveTotalPrice"
						:formatter="formattedNumber"
						width="150"
					/>
					<el-table-column label="本次开票数" prop="currentInvoiceNum" width="180">
						<template #default="scope">
							<el-input-number 
								:step="0.1" 
								:min="0" 
								style="width: 100%"
								:precision="2"
								v-model="scope.row.currentInvoiceNum"
								@change="invoiceNumBlur(scope.row)"
								:disabled="isProductInvoiceDisabled(scope.row)"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column
						label="本次开票金额(元)"
						prop="currentInvoiceAmount"
						width="180"
					>
						<template #default="scope">
							<el-input-number 
								:step="0.01" 
								:min="0" 
								style="width: 100%"
								:precision="2"
								v-model="scope.row.currentInvoiceAmount"
								@change="invoiceAmountBlur(scope.row)"
								:disabled="isProductInvoiceDisabled(scope.row)"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="未开票数" prop="noInvoiceNum" width="120">
						<template #default="scope">
							<el-input
								type="number"
								min="0"
								disabled
								v-model="scope.row.noInvoiceNum"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column
						label="未开票金额(元)"
						prop="noInvoiceAmount"
						width="200"
					>
						<template #default="scope">
							<el-input
								type="number"
								min="0"
								disabled
								v-model="scope.row.noInvoiceAmount"
								:formatter="formattedInputNumber"
								:precision="2"
								:step="0.01"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column label="登记人" prop="register" width="100">
						<!-- <template #default="{ row }">
							<el-input
								v-model="row.register"
								placeholder="请输入登记人"
								disabled
							/>
						</template> -->
					</el-table-column>
					<el-table-column label="登记日期" prop="registerDate" width="150">
						<!-- <template #default="{ row }">
							<el-date-picker
								style="width: 100%"
								v-model="row.registerDate"
								value-format="YYYY-MM-DD"
								format="YYYY-MM-DD"
								type="date"
								placeholder="请选择"
								clearable
								disabled
							/>
						</template> -->
					</el-table-column>
				</el-table>
			</el-form>
		</FormDialog>
	</div>
</template>

<script setup>
import pagination from "@/components/PIMTable/Pagination.vue";
import FormDialog from '@/components/Dialog/FormDialog.vue';
import { onMounted, ref, computed } from "vue";
import { Search } from "@element-plus/icons-vue";
import { ElMessageBox } from "element-plus";
// import {userListNoPage} from "@/api/system/user.js";
import {
	getSalesLedgerWithProducts,
	ledgerListPage,
	productList,
} from "@/api/salesManagement/salesLedger.js";
import { invoiceRegistrationSave } from "@/api/salesManagement/invoiceRegistration.js";
import useFormData from "@/hooks/useFormData";
import useUserStore from "@/store/modules/user";
import dayjs from "dayjs";

const { proxy } = getCurrentInstance();
const userStore = useUserStore();
const tableData = ref([]);
const productData = ref([]);
const selectedRows = ref([]);
const tableLoading = ref(false);
const page = reactive({
	current: 1,
	size: 100,
});
const total = ref(0);
// 用户信息表单弹框数据
const operationType = ref("");
const dialogFormVisible = ref(false);
const data = reactive({
	searchForm: {
		customerName: "",
		status: false,
		customerContractNo: undefined, // 客户合同号
		projectName: undefined, // 项目名称
		createUer: undefined, // 登记人
		issueDate: undefined, // 开票日期
		createTime: undefined, // 录入日期：
		productCategory: "",
		isInvoice: 1
	},
	form: {
		salesLedgerId: "",
		customerName: "",
		salesman: "",
		projectName: "",
		productData: [],
		invoiceNo: "",
		createUer: userStore.nickName,
		issueDate: dayjs().format("YYYY-MM-DD"),
		selectedContractIds: [], // 新增：存储所有选中的合同ID
		isBatch: false // 新增：标识是否为批量操作
	},
	rules: {
		createUer: [{ required: true, message: "请选择", trigger: "blur" }],
		issueDate: [{ required: true, message: "请选择", trigger: "change" }],
		invoiceNo: [{ required: true, message: "请输入", trigger: "change" }],
		createTime: [{ required: true, message: "请选择", trigger: "change" }],
	},
});
const { form, rules } = toRefs(data);
const { form: searchForm, resetForm } = useFormData(data.searchForm);

const formattedNumber = (row, column, cellValue) => {
	if (cellValue == 0) {
		return parseFloat(cellValue).toFixed(2);
	}
	if (cellValue) {
		return parseFloat(cellValue).toFixed(2);
	} else {
		return cellValue;
	}
};

const formattedInputNumber = (value) => {
	return value ? parseFloat(value).toFixed(2) : 0;
};

// 判断是否可以开票（基于选中的台账数据）
const canInvoice = computed(() => {
	if (selectedRows.value.length === 0) {
		return false;
	}
	// 检查所有选中的台账，只要有一个未开票金额大于0，就可以开票
	return selectedRows.value.some(row => {
		const noInvoiceAmount = parseFloat(row.noInvoiceAmountTotal || 0);
		return noInvoiceAmount > 0;
	});
});

// 判断单个产品是否可以开票
const isProductInvoiceDisabled = (row) => {
	// 检查未开票金额和未开票数，如果都为0或小于等于0，则禁用
	// 优先使用 tempnoInvoiceAmount 和 tempNoInvoiceNum（初始值），如果没有则使用 noInvoiceAmount 和 originalNoInvoiceNum
	const noInvoiceAmount = parseFloat(row.tempnoInvoiceAmount || row.noInvoiceAmount || 0);
	const noInvoiceNum = parseFloat(row.tempNoInvoiceNum || row.originalNoInvoiceNum || row.noInvoiceNum || 0);
	return noInvoiceAmount <= 0 || noInvoiceNum <= 0;
};

// 查询列表
/** 搜索按钮操作 */
const handleQuery = () => {
	page.current = 1;
	getList();
};
const paginationChange = (obj) => {
	page.current = obj.page;
	page.size = obj.limit;
	getList();
};
const getList = () => {
	tableLoading.value = true;
	ledgerListPage({ ...searchForm, ...page }).then((res) => {
		tableLoading.value = false;
		tableData.value = res.records;
		total.value = res.total;
		expandedRowKeys.value = [];
	});
};
// 表格选择数据
const handleSelectionChange = (selection) => {
	console.log("selection", selection);
	selectedRows.value = selection.filter(
		(item) => item.salesContractNo !== undefined
	);
};
const expandedRowKeys = ref([]);
// 展开行
const expandChange = (row, expandedRows) => {
	if (expandedRows.length > 0) {
		expandedRowKeys.value = [];
		try {
			productList({ salesLedgerId: row.id, type: 1 }).then((res) => {
				const index = tableData.value.findIndex((item) => item.id === row.id);
				if (index > -1) {
					tableData.value[index].children = res.data;
				}
				expandedRowKeys.value.push(row.id);
			});
		} catch (error) {
			console.log(error);
		}
	} else {
		expandedRowKeys.value = [];
	}
};
// 主表合计方法
const summarizeMainTable = (param) => {
	return proxy.summarizeTable(param, [
		"contractAmount",
		"invoiceTotal",
		"noInvoiceAmountTotal",
	]);
};
// 子表合计方法
const summarizeChildrenTable = (param) => {
	return proxy.summarizeTable(param, [
		"taxInclusiveUnitPrice",
		"taxInclusiveTotalPrice",
		"taxExclusiveTotalPrice",
		"invoiceNum",
		"invoiceAmount",
		"currentInvoiceAmount",
		"noInvoiceNum",
		"noInvoiceAmount",
		"currentInvoiceNum",
	]);
};
// 打开弹框
const openForm = () => {
	// 判断是否选择了合同
	if (selectedRows.value.length === 0) {
		proxy.$modal.msgError("请至少选择一条合同");
		return;
	}
	
	// 检查所有选择的合同是否具有相同的客户名称
	const firstRow = selectedRows.value[0];
	const isSameCustomer = selectedRows.value.every(row =>
		row.customerName === firstRow.customerName
	);
	
	if (!isSameCustomer) {
		proxy.$modal.msgError("请选择相同客户名称的合同");
		return;
	}
	
	// 允许不同的销售合同号批量处理，无需检查重复
	
	form.value = {};
	productData.value = [];
	
	// 加载所有选中合同的产品数据
	const promises = selectedRows.value.map(row =>
		getSalesLedgerWithProducts({ id: row.id })
	);
	
	Promise.all(promises).then(results => {
		// 合并所有合同的产品数据，并为每个产品添加对应的合同信息
		const allProductData = [];
		results.forEach((result, index) => {
			const contract = selectedRows.value[index];
			// const contractId = contract.id;
			if (result.productData) {
				result.productData.forEach(item => {
					allProductData.push({
						...item,
						// id: contractId, // 明确设置合同ID
						salesContractNo: contract.salesContractNo, // 添加销售合同号
						customerName: contract.customerName, // 添加客户名称
						customerContractNo: contract.customerContractNo // 添加客户合同号
					});
				});
			}
		});
		
		// 设置表单数据（使用第一个合同的基本信息，销售合同号留空）
		form.value = { ...results[0] };
		form.value.createTime = dayjs().format("YYYY-MM-DD");
		form.value.issueDate = dayjs().format("YYYY-MM-DD");
		form.value.createUer = userStore.nickName;
		form.value.selectedContractIds = selectedRows.value.map(row => row.id); // 存储所有选中的合同ID
		form.value.salesContractNo = ""; // 销售合同号留空，因为会在产品表格中分别显示
		
		productData.value = allProductData;
		
		// 对于不能开票的产品，将开票数和开票金额设置为0
		productData.value.forEach(item => {
			if (isProductInvoiceDisabled(item)) {
				item.currentInvoiceNum = 0;
				item.currentInvoiceAmount = 0;
			}
		});
		
		dialogFormVisible.value = true;
		console.log("productData.value ", productData.value);
	});
};
// 提交表单
const submitForm = () => {
	proxy.$refs["formRef"].validate((valid) => {
		if (valid) {
			// 如果是批量操作，将所有合同的数据放在一个数组里，只调用一次接口
			if (selectedRows.value.length > 1) {
				// 创建包含所有合同数据的数组
				const batchData = selectedRows.value.map(contract => {
					// 筛选出属于当前合同的产品数据
					const contractProductData = productData.value.filter(item =>
						item.salesLedgerId === contract.id
					);
					
					// 为每个销售合同号创建独立的对象
					return {
						// 基础表单数据
						issueDate: form.value.issueDate,
						createTime: form.value.createTime,
						createUer: form.value.createUer,
						invoiceNo: form.value.invoiceNo,
						
						// 合同实际信息
						id: contract.id, // 使用id作为字段名，值为salesLedgerId
						salesContractNo: contract.salesContractNo, // 使用实际的销售合同号
						customerName: contract.customerName, // 使用实际的客户名称
						customerId: contract.customerId, // 添加客户ID
						customerContractNo: contract.customerContractNo, // 使用实际的客户合同号
						projectName: contract.projectName, // 使用实际的项目名称
						salesman: contract.salesman, // 使用实际的业务员
						
						// 产品数据
						productData: proxy.HaveJson(contractProductData),
						
						// 批量标识
						isBatch: true
					};
				});
				
				// 只调用一次接口，传递包含所有合同数据的数组
				invoiceRegistrationSave(batchData).then(() => {
					proxy.$modal.msgSuccess("批量新增成功");
					closeDia();
					getList();
				});
			} else {
				// 单个合同提交逻辑 - 也以数组形式传递
				const singleContract = selectedRows.value[0];
				const singleFormArray = [
					{
						// 基础表单数据
						issueDate: form.value.issueDate,
						createTime: form.value.createTime,
						createUer: form.value.createUer,
						invoiceNo: form.value.invoiceNo,
						
						// 合同实际信息
						id: singleContract.id, // 使用id作为字段名，值为salesLedgerId
						salesContractNo: singleContract.salesContractNo, // 使用实际的销售合同号
						customerName: singleContract.customerName, // 使用实际的客户名称
						customerId: singleContract.customerId, // 添加客户ID
						customerContractNo: singleContract.customerContractNo, // 使用实际的客户合同号
						projectName: singleContract.projectName, // 使用实际的项目名称
						salesman: singleContract.salesman, // 使用实际的业务员
						
						// 产品数据
						productData: proxy.HaveJson(productData.value),
						
						// 批量标识
						isBatch: false
					}
				];
				invoiceRegistrationSave(singleFormArray).then((res) => {
					proxy.$modal.msgSuccess("提交成功");
					closeDia();
					getList();
				});
			}
		}
	});
};
// 关闭弹框
const closeDia = () => {
	proxy.resetForm("formRef");
	dialogFormVisible.value = false;
};
// 导出
const handleOut = () => {
	ElMessageBox.confirm("选中的内容将被导出，是否确认导出？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			proxy.download("/invoiceRegistration/export", {}, "开票登记信息.xlsx");
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

// 导出销售台账
const handleExport = () => {
	ElMessageBox.confirm("选中的内容将被导出，是否确认导出？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			proxy.download("/sales/ledger/exportOne", { ...searchForm, ...page }, "开票登记.xlsx");
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};

//本次开票失焦操作
const invoiceNumBlur = (row) => {
	if (!row.currentInvoiceNum) {
		row.currentInvoiceNum = 0;
	}
	if (row.currentInvoiceNum > row.tempNoInvoiceNum) {
		proxy.$modal.msgWarning("本次开票数不得大于未开票数");
		row.currentInvoiceNum = 0;
	}
	// 计算本次开票金额
	row.currentInvoiceAmount = (
		row.currentInvoiceNum * row.taxInclusiveUnitPrice
	).toFixed(2);
	// 计算未开票数
	row.noInvoiceNum = (row.originalNoInvoiceNum - row.currentInvoiceNum).toFixed(
		2
	);
	// 计算未开票金额
	row.noInvoiceAmount = (
		row.tempnoInvoiceAmount - row.currentInvoiceAmount
	).toFixed(2);
};
// 本次开票金额失焦操作
const invoiceAmountBlur = (row) => {
	if (!row.currentInvoiceAmount) {
		row.currentInvoiceAmount = 0;
	}
	// 计算是否超过开票总金额
	if (row.currentInvoiceAmount > row.tempnoInvoiceAmount) {
		proxy.$modal.msgWarning("本次开票金额不得大于未开票金额");
		row.currentInvoiceAmount = 0;
	}
	// 计算本次开票数
	row.currentInvoiceNum = (
		row.currentInvoiceAmount / row.taxInclusiveUnitPrice
	).toFixed(2);
	console.log("row.currentInvoiceNum ", row.currentInvoiceNum);
	console.log(" row.originalNoInvoiceNum  ", row.originalNoInvoiceNum);
	// 计算未开票数
	row.noInvoiceNum = (row.originalNoInvoiceNum - row.currentInvoiceNum).toFixed(
		2
	);
	// 计算未开票金额
	row.noInvoiceAmount = (
		row.tempnoInvoiceAmount - row.currentInvoiceAmount
	).toFixed(2);
};

onMounted(() => {
	getList();
});
</script>

<style scoped lang="scss">
.table_list {
	margin-top: unset;
}
.flex {
	display: flex;
}
.justify-between {
	justify-content: space-between;
}
::v-deep(.el-checkbox__label) {
	font-weight: bold;
}
</style>





