<template>
	<div class="app-container">
		<div class="search_form">
			<div>
				<span class="search_title">临期日期：</span>
				<el-date-picker
					v-model="searchForm.expiryDate"
					value-format="YYYY-MM-DD"
					format="YYYY-MM-DD"
					type="date"
					placeholder="请选择"
					clearable
					@change="handleQuery"
				/>
				<span class="search_title ml10">处理日期：</span>
				<el-date-picker
					v-model="searchForm.handleDate"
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
				<el-button @click="resetQuery" style="margin-left: 10px"
				>重置</el-button
				>
			</div>
		</div>
		<div class="table_actions" style="margin-bottom: 10px;">
			<el-button type="primary" @click="openForm('add')">新增</el-button>
			<el-button type="danger" @click="handleDelete">删除</el-button>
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
			>
				<!-- 表格插槽 -->
				<template #status="{ row }">
					<el-tag :type="row.status === 1 ? 'warning' : 'success'">
						{{ row.status === 1 ? '待处理' : '已处理' }}
					</el-tag>
				</template>

				<template #operation="{ row }">
					<el-button type="primary" link @click="openForm('view', row)">查看</el-button>
					<el-button type="primary" link @click="openForm('edit', row)" v-if="row.status === 1">编辑</el-button>
				</template>
			</PIMTable>
		</div>
		<form-dia ref="formDia" @close="handleQuery"></form-dia>
	</div>
</template>

<script setup>
import {Search} from "@element-plus/icons-vue";
import {onMounted, ref} from "vue";
import FormDia from "@/views/customerService/expiryAfterSales/components/formDia.vue";
import {ElMessageBox} from "element-plus";
// import {expiryAfterSalesDelete, expiryAfterSalesListPage} from "@/api/customerService/index.js"; // 暂时注释掉，使用假数据
import useUserStore from "@/store/modules/user.js";
const { proxy } = getCurrentInstance();
const userStore = useUserStore()

const data = reactive({
	searchForm: {
		expiryDate: "",
		handleDate: "",
		status: ""
	},
	tableData: [],
	page: {
		current: 1,
		size: 10,
		total: 0,
	},
	selectedRows: [],
	tableLoading: false,
	formDia: null,
	tableColumn: [
		{
			label: "临期产品名称",
			prop: "productName",
			width: "",
		},
		{
			label: "产品批号",
			prop: "batchNumber",
			width: "",
		},
		{
			label: "临期日期",
			prop: "expiryDate",
			width: "",
		},
		{
			label: "库存数量",
			prop: "stockQuantity",
			width: "",
		},
		{
			label: "客户名称",
			prop: "customerName",
			width: "",
		},
		{
			label: "问题描述",
			prop: "problemDesc",
			width: "",
		},
		{
			label: "处理状态",
			prop: "status",
			width: "",
			slot: true,
		},
		{
			label: "处理人",
			prop: "handlerName",
			width: "",
		},
		{
			label: "处理日期",
			prop: "handleDate",
			width: "",
		},
		{
			label: "操作",
			prop: "operation",
			slot: true,
			width: "200",
		},
	],
});

const {
	searchForm,
	tableData,
	page,
	selectedRows,
	tableLoading,
	formDia,
	tableColumn,
} = toRefs(data);

// 查询
const handleQuery = () => {
	page.value.current = 1;
	getList();
};

// 选择
const handleSelectionChange = (selection) => {
	selectedRows.value = selection;
};

// 重置
const resetQuery = () => {
	proxy.resetForm("queryRef");
	searchForm.value = {
		expiryDate: "",
		handleDate: "",
		status: ""
	};
	handleQuery();
};

// 分页
const pagination = (obj) => {
	page.value.current = obj.page;
	page.value.size = obj.limit;
	getList();
};

// 获取列表数据
const getList = () => {
	tableLoading.value = true;
	
	// 模拟异步请求
	setTimeout(() => {
		// 假数据
		const mockData = [
			{
				id: 1,
				productName: "维生素C片",
				batchNumber: "VC20240801",
				expiryDate: "2024-12-15",
				stockQuantity: 150,
				customerName: "张三药店",
				problemDesc: "临近保质期需要处理",
				status: 1,
				handlerName: "",
				handleDate: "",
			},
			{
				id: 2,
				productName: "阿莫西林胶囊",
				batchNumber: "AM20240715",
				expiryDate: "2024-11-20",
				stockQuantity: 80,
				customerName: "李四医院",
				problemDesc: "库存积压，临期处理",
				status: 2,
				handlerName: "王五",
				handleDate: "2024-09-25",
			},
			{
				id: 3,
				productName: "感冒灵颗粒",
				batchNumber: "GM20240620",
				expiryDate: "2024-10-30",
				stockQuantity: 200,
				customerName: "赵六诊所",
				problemDesc: "季节性药品，需要清理库存",
				status: 1,
				handlerName: "",
				handleDate: "",
			},
			{
				id: 4,
				productName: "复合维生素片",
				batchNumber: "FH20240510",
				expiryDate: "2024-12-01",
				stockQuantity: 300,
				customerName: "钱七连锁",
				problemDesc: "临期产品退换申请",
				status: 2,
				handlerName: "孙八",
				handleDate: "2024-09-20",
			},
			{
				id: 5,
				productName: "板蓝根颗粒",
				batchNumber: "BL20240430",
				expiryDate: "2024-11-10",
				stockQuantity: 120,
				customerName: "周九药房",
				problemDesc: "批次问题，需要召回",
				status: 1,
				handlerName: "",
				handleDate: "",
			}
		];

		// 简单的搜索过滤
		let filteredData = mockData;
		
		if (searchForm.value.status !== "" && searchForm.value.status !== null) {
			filteredData = filteredData.filter(item => item.status === searchForm.value.status);
		}
		
		if (searchForm.value.expiryDate) {
			filteredData = filteredData.filter(item => item.expiryDate === searchForm.value.expiryDate);
		}
		
		if (searchForm.value.handleDate) {
			filteredData = filteredData.filter(item => item.handleDate === searchForm.value.handleDate);
		}

		// 分页处理
		const start = (page.value.current - 1) * page.value.size;
		const end = start + page.value.size;
		const paginatedData = filteredData.slice(start, end);

		tableLoading.value = false;
		tableData.value = paginatedData;
		page.value.total = filteredData.length;
	}, 500); // 模拟网络延迟
};

// 打开弹框
const openForm = (type, row) => {
	nextTick(() => {
		formDia.value?.openDialog(type, row)
	})
};

// 删除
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
			
			// 模拟删除操作
			setTimeout(() => {
				tableLoading.value = false;
				proxy.$modal.msgSuccess("删除成功");
				console.log("模拟删除的数据ID:", ids);
				getList(); // 重新获取数据
			}, 300);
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
