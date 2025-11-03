<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title">反馈日期：</span>
				<el-date-picker
					v-model="searchForm.feedbackDate"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					type="date"
					placeholder="请选择"
					clearable
					@change="handleQuery"
				/>
				<span class="search_title ml10">处理日期：</span>
				<el-date-picker
					v-model="searchForm.disDate"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					type="date"
					placeholder="请选择"
					clearable
					@change="handleQuery"
				/>
        <span style = "margin-left: 10px;" class="search_title">处理状态：</span>
        <el-select v-model="searchForm.status" placeholder="请选择状态" @change="handleQuery" style="width: 140px" clearable>
          <el-option label="待处理" :value="1"></el-option>
          <el-option label="已处理" :value="2"></el-option>
        </el-select>
				<el-button type="primary" @click="handleQuery" style="margin-left: 10px"
				>搜索</el-button
				>
				<el-button @click="handleOut" style="margin-left: 10px">导出</el-button>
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
		<form-dia ref="formDia" @close="handleQuery"></form-dia>
	</div>
</template>

<script setup>
import {Search} from "@element-plus/icons-vue";
import {onMounted, ref, getCurrentInstance, nextTick} from "vue";
import FormDia from "@/views/customerService/afterSalesHandling/components/formDia.vue";
import {ElMessageBox} from "element-plus";
import {afterSalesServiceDelete, afterSalesServiceListPage} from "@/api/customerService/index.js";
import useUserStore from "@/store/modules/user.js";
const { proxy } = getCurrentInstance();
const userStore = useUserStore()

const data = reactive({
	searchForm: {
		feedbackDate: "",
		disDate: "",
	},
});
const { searchForm } = toRefs(data);

const tableColumn = ref([
	{
		label: "处理状态",
		prop: "status",
		dataType: "tag",
		formatData: (params) => {
			if (params == 1) {
				return "待处理";
			} else if (params == 2) {
				return "已处理";
			} else {
				return null;
			}
		},
		formatType: (params) => {
			if (params == 1) {
				return "danger";
			} else if (params == 2) {
				return "success";
			} else {
				return null;
			}
		},
	},
	{
		label: "反馈日期",
		prop: "feedbackDate",
		width: 150,
	},
	{
		label: "登记人",
		prop: "checkNickName",
	},
	{
		label: "客户名称",
		prop: "customerName",
		width: 200,
	},
	{
		label: "问题描述",
		prop: "proDesc",
		width:300
	},
	{
		label: "关联部门",
		prop: "deptName",
		width: 200,
	},
	{
		label: "处理人",
		prop: "disposeNickName",
	},
	{
		label: "处理结果",
		prop: "disRes",
		width: 200,
	},
	{
		label: "处理日期",
		prop: "disDate",
		width: 150,
	},
	{
		dataType: "action",
		label: "操作",
		align: "center",
		fixed: 'right',
		width: 120,
		operation: [
			{
				name: "处理",
				type: "text",
				clickFun: (row) => {
					openForm("approve", row);
				},
				disabled: (row) => {
					return row.status !== 1
				}
			},
			{
				name: "查看",
				type: "text",
				clickFun: (row) => {
					openForm("view", row);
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
const formDia = ref()

// 查询列表
/** 搜索按钮操作 */
const handleQuery = () => {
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
	afterSalesServiceListPage({ ...searchForm.value, ...page }).then((res) => {
		tableLoading.value = false;
		tableData.value = res.data.records;
		page.total = res.data.total;
	});
};

// 打开弹框
const openForm = (type, row) => {
	nextTick(() => {
		formDia.value?.openDialog(type, row)
	})
};

const handleDelete = () => {
	let ids = [];
	if (selectedRows.value.length > 0) {
		ids = selectedRows.value.map((item) => item.id);
	} else {
		proxy.$modal.msgWarning("请选择数据");
		return;
	}
	ElMessageBox.confirm("选中的内容将被删除，是否确认删除？", "删除提示", {
		confirmButtonText: "确认",
		cancelButtonText: "取消",
		type: "warning",
	})
		.then(() => {
			tableLoading.value = true;
			afterSalesServiceDelete(ids)
				.then((res) => {
					proxy.$modal.msgSuccess("删除成功");
					getList();
				})
				.finally(() => {
					tableLoading.value = false;
				});
		})
		.catch(() => {
			proxy.$modal.msg("已取消");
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
			proxy.download("/afterSalesService/exportTwo", {}, "售后处理.xlsx");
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