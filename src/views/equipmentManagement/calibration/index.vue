<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title">检定日期：</span>
				<el-date-picker
					v-model="searchForm.recordDate"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					type="date"
					placeholder="请选择"
					clearable
					style="width: 160px"
					@change="handleQuery"
				/>
				<span class="search_title ml10">录入日期：</span>
				<el-date-picker
					v-model="searchForm.entryDate"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					type="date"
					placeholder="请选择"
					clearable
					style="width: 160px"
					@change="handleQuery"
				/>
				<span class="search_title ml10">计量器具编号：</span>
				<el-input v-model="searchForm.code" placeholder="请输入编号" clearable style="width: 240px" @change="handleQuery"/>
<!--				<span class="search_title ml10">状态：</span>-->
<!--				<el-select v-model="searchForm.status" placeholder="请选择状态" @change="handleQuery" style="width: 160px" clearable>-->
<!--					<el-option label="有效" :value="1"></el-option>-->
<!--					<el-option label="逾期" :value="2"></el-option>-->
<!--				</el-select>-->
				<el-button type="primary" @click="handleQuery" style="margin-left: 10px"
				>搜索</el-button
				>
				<el-button @click="handleReset" style="margin-left: 10px">重置</el-button>
			</div>
			<div>
				<el-button @click="handleOut">导出</el-button>
			</div>
		</div>
		<div class="table_list">
			<PIMTable
				rowKey="id"
				:column="tableColumn"
				:tableData="tableData"
				:page="page"
				:isSelection="true"
				@selection-change="handleSelectionChange"
				:tableLoading="tableLoading"
				@pagination="pagination"
			></PIMTable>
		</div>
		<calibration-dia ref="calibrationDia" @close="handleQuery"></calibration-dia>
	</div>
</template>

<script setup>
import {onMounted, ref, reactive, toRefs, getCurrentInstance, nextTick} from "vue";
import {ElMessageBox, ElMessage} from "element-plus";
import useUserStore from "@/store/modules/user.js";
import CalibrationDia from "@/views/equipmentManagement/measurementEquipment/components/calibrationDia.vue";
import {ledgerRecordListPage, ledgerRecordDelete} from "@/api/equipmentManagement/calibration.js";
const { proxy } = getCurrentInstance();
const userStore = useUserStore()

const data = reactive({
	searchForm: {
		recordDate: "",
		code: "",
		entryDate: "",
	},
});
const { searchForm } = toRefs(data);

const tableColumn = ref([
	// {
	// 	label: "状态",
	// 	prop: "status",
	// 	dataType: "tag",
	// 	formatData: (params) => {
	// 		if (params == 1) {
	// 			return "有效";
	// 		} else if (params == 2) {
	// 			return "逾期";
	// 		} else {
	// 			return null;
	// 		}
	// 	},
	// 	formatType: (params) => {
	// 		if (params == 1) {
	// 			return "success";
	// 		} else if (params == 2) {
	// 			return "danger";
	// 		} else {
	// 			return null;
	// 		}
	// 	},
	// },
	{
		label: "检定日期",
		prop: "recordDate",
		width: 130,
	},
	{
		label: "计量器具编号",
		prop: "code",
		width: 150,
	},
	{
		label: "计量器具名称",
		prop: "name",
		width: 200,
	},
	{
		label: "规格型号",
		prop: "model",
		width:200
	},
	{
		label: "有效期",
		prop: "valid",
		width: 100,
	},
	{
		label: "录入人",
		prop: "userName",
	},
	{
		label: "录入日期",
		prop: "entryDate",
		width: 130,
	},
	{
		dataType: "action",
		label: "操作",
		width: 140,
		align: "center",
		fixed: 'right',
		operation: [
			{
				name: "编辑",
				type: "text",
				clickFun: (row) => {
					openCalibrationDia("edit", row);
				},
			},
			{
				name: "删除",
				type: "text",
				style: {
					color: "#F56C6C"
				},
				clickFun: (row) => {
					handleDelete(row);
				},
			},
		],
	},
]);
const tableData = ref([]);
const tableLoading = ref(false);
const page = reactive({
	current: 1,
	size: 100,
	total: 0,
});
const selectedRows = ref([]);

// 表格选择数据
const handleSelectionChange = (selection) => {
	selectedRows.value = selection;
};
const calibrationDia = ref()

// 查询列表
/** 搜索按钮操作 */
const handleQuery = () => {
	page.current = 1;
	getList();
};

// 重置搜索条件
const handleReset = () => {
	searchForm.value.recordDate = "";
	searchForm.value.entryDate = "";
	searchForm.value.code = "";
	page.current = 1;
	getList();
};
const pagination = (obj) => {
	page.current = obj.page;
	page.size = obj.limit;
	getList();
};
const getList = () => {
	tableLoading.value = true;
	ledgerRecordListPage({ ...searchForm.value, ...page }).then((res) => {
		tableLoading.value = false;
		tableData.value = res.data.records;
		page.total = res.data.total;
	}).catch((err) => {
		tableLoading.value = false;
	})
};

// 打开检定校准弹框
const openCalibrationDia = (type, row) => {
	nextTick(() => {
		calibrationDia.value?.openDialog(type, row)
	})
}

// 删除记录
const handleDelete = (row) => {
	ElMessageBox.confirm(`确认删除计量器具编号为"${row.code}"的检定记录吗？`, "删除确认", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			ledgerRecordDelete([row.id]).then(() => {
				ElMessage.success("删除成功");
				getList();
			}).catch(() => {
				ElMessage.error("删除失败");
			});
		})
		.catch(() => {
			proxy.$modal.msg("已取消删除");
		});
};

// 导出
const handleOut = () => {
	ElMessageBox.confirm("选中的内容将被导出，是否确认导出？", "导出", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			proxy.download("/measuringInstrumentLedgerRecord/export", {}, "检定校准记录.xlsx");
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
		});
};
onMounted(() => {
	getList();
});
</script>

<style scoped>

</style>