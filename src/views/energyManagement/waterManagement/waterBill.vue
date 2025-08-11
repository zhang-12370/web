<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title">设备名称：</span>
				<el-input
					v-model="searchForm.name"
					style="width: 240px"
					placeholder="请输入"
					@change="handleQuery"
					clearable
					:prefix-icon="Search"
				/>
				<el-button type="primary" @click="handleQuery" style="margin-left: 10px"
				>搜索</el-button
				>
			</div>
			<div>
				<el-button type="primary" @click="openForm('add')">新增</el-button>
				<el-button type="danger" plain @click="handleDelete">删除</el-button>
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
import {onMounted, ref, reactive, nextTick} from "vue";
import FormDia from "@/views/energyManagement/waterManagement/components/waterBillForm.vue";
import {ElMessageBox} from "element-plus";
import {waterBillDelete, waterBillListPage} from "@/api/energyManagement/waterManagement.js";
const { proxy } = getCurrentInstance();

const data = reactive({
	searchForm: {
		name: "",
	},
});
const { searchForm } = toRefs(data);

const selectedRows = ref([]);
const tableColumn = ref([
	{
		label: "设备名称",
		prop: "name",
		width: 200,
	},
	{
		label: "规格型号",
		prop: "code",
		width: 200,
	},
	{
		label: "用水量",
		prop: "waterConsumption",
	},
	{
		label: "水费单价",
		prop: "waterPrice",
	},
	{
		label: "水费金额",
		prop: "waterBill",
		width:150
	},
	{
		label: "计费日期",
		prop: "billDate",
		width: 150,
	},
	{
		label: "用水类型",
		prop: "waterType",
		width:120
	},
	{
		dataType: "action",
		label: "操作",
		align: "center",
		fixed: 'right',
		operation: [
			{
				name: "编辑",
				type: "text",
				clickFun: (row) => {
					openForm("edit", row);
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
	waterBillListPage({ ...searchForm.value, ...page }).then((res) => {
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
			waterBillDelete(ids)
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
onMounted(() => {
	getList();
});
</script>

<style scoped>

</style>
