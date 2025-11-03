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
		
	</div>
</template>

<script setup>
import {Search} from "@element-plus/icons-vue";
import {onMounted, ref, getCurrentInstance} from "vue";
import {listPageByTrend} from "@/api/energyManagement/index.js";
import { ElMessageBox } from "element-plus";

const { proxy } = getCurrentInstance();

const data = reactive({
	searchForm: {
		name: "",
	},
});
const { searchForm } = toRefs(data);

const tableColumn = ref([
	{
		label: "设备名称",
		prop: "name",
		width: 220,
	},
	{
		label: "规格型号",
		prop: "code",
		width: 220,
	},
	{
		label: "运行时间",
		prop: "runDate",
		width: 250,
	},
	{
		label: "昨日用电量",
		prop: "toDayNum",
	},
	{
		label: "本月平均电量",
		prop: "avgNum",
		width:150
	},
	{
		label: "趋势",
		prop: "trend",
		width: 220,
	},
]);
const tableData = ref([]);
const selectedRows = ref([]);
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
	listPageByTrend({ ...searchForm.value, ...page }).then((res) => {
		tableLoading.value = false;
		tableData.value = res.data.records;
		page.total = res.data.total;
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
			proxy.download("/equipmentEnergyConsumption/exportTwo", {}, "能源趋势.xlsx");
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